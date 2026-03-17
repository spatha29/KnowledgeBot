# KnowledgeBot (Disability Rights Assistant)

KnowledgeBot is an AI-powered web assistant designed to help users explore **disability rights information, services, and resources** through a conversational interface.

The application leverages modern frontend technologies and integrates with an AI backend (Amazon Q Business) to provide intelligent, context-aware responses.

---

## Overview

This project focuses on building an **accessible, user-friendly chatbot interface** that enables users to:

* ask questions about disability rights
* navigate available resources
* receive AI-generated responses based on curated knowledge sources

The system is designed with **accessibility and simplicity** in mind.

---

## Features

### AI-Powered Chat Interface

Interactive chatbot that provides contextual responses to user queries.

### Knowledge-Based Responses

Answers are generated using structured knowledge sources (documents and web content).

### Feedback Mechanism

Users can provide feedback on responses to improve system performance.

### Accessibility-Focused Design

UI components are designed to be usable by a wide range of users, including those with disabilities.

---

## Tech Stack

### Frontend

* React.js
* JavaScript
* Material UI (UI components)

### Backend (Not included in this public repo)

* AWS Lambda
* API Gateway
* Amazon Q Business

### Deployment

* AWS Amplify (Frontend)
* AWS CloudFormation (Backend – excluded from this repo)

---

## Repository Structure

```
KnowledgeBot/
├── frontend/               # React frontend application
│   ├── public/             # Static assets
│   ├── src/                # Source code
│   │   ├── Assets/         # Images and icons
│   │   ├── Components/     # UI components
│   │   ├── services/       # API integration layer
│   │   └── utilities/      # Helper functions
│   ├── package.json
│   └── .gitignore
│
├── docs/                   # Supporting documentation
├── buildspec.yml           # Build configuration
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/spatha29/KnowledgeBot.git
cd KnowledgeBot
```

---

### 2. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The app will run on:

```
http://localhost:3000
```

---


## Deployment

The frontend can be deployed using AWS Amplify or any static hosting provider.

Backend infrastructure (AWS Lambda, API Gateway, Amazon Q Business) is intentionally **excluded from this repository** for security and configuration control.

---

## Security Notes

* No credentials or secrets are included in this repository
* Backend infrastructure and deployment scripts are excluded
* Environment variables must be configured locally
* Avoid exposing API endpoints publicly without proper protection

---

## Project Scope

This repository focuses on the **frontend application and user experience**.

The backend infrastructure is:

* environment-specific
* not required for understanding the UI
* excluded to prevent accidental exposure of sensitive configurations

---

## License

Add your preferred license here.
