import React, { useState, useRef, useEffect } from 'react';
import { Grid, Avatar, Box, CircularProgress, Typography } from "@mui/material";
import UserAvatar from "../Assets/UserAvatar.svg";
import createMessageBlock from "../utilities/createMessageBlock";
import ChatInput from "./ChatInput";
import AmazonQService from "../services/amazonQService";
import TranslationService from "../services/translationService";
import CONFIG from "../config";
import { useLanguage } from "../utilities/LanguageContext";
import { TEXT } from "../utilities/constants";
import Switch from "./Switch";
import BotResponse from "./BotResponse";

// Debug logging is controlled in config.js

function AmazonQChat() {
  const [messageList, setMessageList] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [lastSystemMessageId, setLastSystemMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const { currentLanguage } = useLanguage();
  
  // Reset conversation when language changes to ensure consistent language in responses
  useEffect(() => {
    // Only reset if there's an existing conversation
    if (conversationId) {
      setConversationId(null);
      setLastSystemMessageId(null);
    }
  }, [currentLanguage, conversationId]);

  useEffect(() => {
    scrollToBottom();
    // Log conversation state on mount and updates
      conversationId, 
      lastSystemMessageId,
      messageCount: messageList.length,
      currentLanguage: currentLanguage
    });
  }, [messageList, conversationId, lastSystemMessageId, currentLanguage]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSendMessage = async (inputText) => {
    setProcessing(true);
    
    // Add user message to UI
    const userMessageBlock = createMessageBlock(inputText, "USER", "TEXT", "SENT");
    setMessageList(prevList => [...prevList, userMessageBlock]);
    
    try {
      // Modify input text for Spanish language
      const modifiedInput = currentLanguage === 'EN' ?  inputText : `${inputText} in spanish`;
      
      // Call Amazon Q Business API
      const data = await AmazonQService.sendMessage(modifiedInput, currentLanguage, conversationId, lastSystemMessageId);
      
      // Log the raw API response
      
      // Store conversation IDs
      if (data.conversationId) {
        setConversationId(data.conversationId);
      }
      
      if (data.systemMessageId) {
        setLastSystemMessageId(data.systemMessageId);
      }
      
      // Get response message
      let messageToDisplay = data.systemMessage || "No response received";
      
      // Check if translation is needed and translate
      if (TranslationService.needsTranslation(messageToDisplay, currentLanguage)) {
        try {
          messageToDisplay = await TranslationService.translate(messageToDisplay, currentLanguage);
          // Add translation indicator
          messageToDisplay = `${messageToDisplay}\n\n[${currentLanguage === 'ES' ? 'Traducción automática' : 'Automatic translation'}]`;
        } catch (error) {
          console.error('Translation failed:', error);
        }
      }
      
      // Create bot response message block
      const botMessageBlock = createMessageBlock(
        messageToDisplay, 
        "BOT", 
        "TEXT", 
        "RECEIVED", 
        "", 
        "", 
        data.isNoAnswerFound ? [] : data.sourceAttributions || [], // Don't show citations for no-answer
        data.systemMessageId || "",
        "",
        data.conversationId,
        data.isNoAnswerFound // Pass the no-answer flag to the message block
      );
      
      // Debug log the message block
        messageId: botMessageBlock.messageId,
        conversationId: botMessageBlock.conversationId,
        state: botMessageBlock.state,
        isNoAnswerFound: botMessageBlock.isNoAnswerFound,
        hasCitations: botMessageBlock.citations && botMessageBlock.citations.length > 0,
        fullBlock: botMessageBlock
      });
      
      setMessageList(prevList => {
        const newList = [...prevList, botMessageBlock];
          sentBy: msg.sentBy,
          messageId: msg.messageId,
          conversationId: msg.conversationId,
          state: msg.state,
          isNoAnswerFound: msg.isNoAnswerFound
        })));
        return newList;
      });
      
    } catch (error) {
      console.error("Error in chat interaction:", error);
      const errorMessage = createMessageBlock(
        CONFIG.ui.errorMessage[currentLanguage],
        "BOT",
        "TEXT",
        "RECEIVED"
      );
      setMessageList(prevList => [...prevList, errorMessage]);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Box display="flex" flexDirection="column" justifyContent="space-between" className="appHeight100 appWidth100">
      <Box display="flex" justifyContent="space-between" alignItems="center" p={2} borderBottom="1px solid #e0e0e0">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="body2" mr={1} sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Age Group:</Typography>
          <Switch />
        </div>
      </Box>
      
      <Box flex={1} overflow="auto" className="chatScrollContainer">
        {messageList.length === 0 ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            <div>{CONFIG.ui.emptyStateMessage[currentLanguage]}</div>
          </Box>
        ) : (
          messageList.map((msg, index) => {
            return (
              <Box key={index} mb={2}>
                {msg.sentBy === "USER" ? (
                  <UserMessage message={msg.message} />
                ) : (
                  <BotResponse 
                    message={msg.message} 
                    citations={msg.citations}
                    messageId={msg.messageId}
                    conversationId={msg.conversationId}
                    state={msg.state}
                    isNoAnswerFound={msg.isNoAnswerFound}
                  />
                )}
              </Box>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </Box>
      
      <Box sx={{ width: "100%" }}>
        {processing && (
          <Box display="flex" justifyContent="center" my={1}>
            <CircularProgress size={24} />
          </Box>
        )}
        <ChatInput 
          onSendMessage={handleSendMessage} 
          processing={processing} 
          placeholder={TEXT[currentLanguage].CHAT_INPUT_PLACEHOLDER}
        />
      </Box>
    </Box>
  );
}

function UserMessage({ message }) {
  return (
    <Grid container direction="row" justifyContent="flex-end" alignItems="flex-end">
      <Grid item className="userMessage" sx={{ backgroundColor: (theme) => theme.palette.background.userMessage }}>
        <div>{message}</div>
      </Grid>
      <Grid item>
        <Avatar alt={"User Profile Pic"} src={UserAvatar} />
      </Grid>
    </Grid>
  );
}

export default AmazonQChat;