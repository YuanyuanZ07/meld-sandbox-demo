# Meld Quote Sandbox Demo

A simple full-stack demo that integrates with the **Meld White-Label Sandbox API** to retrieve cryptocurrency purchase quotes.

The application demonstrates how to securely call the Meld API using a backend proxy and display provider quotes in a lightweight frontend interface.

---

## Overview

This project was built as a small sandbox integration to test the **Meld quote endpoint**.

Users can enter basic parameters such as:

- Country code
- Source currency
- Destination currency
- Payment method
- Source amount

The application then retrieves available quotes from different providers and displays them in the UI.

---

## Architecture

The project uses a **simple full-stack structure**.

Frontend  
React + Vite

Backend  
Node.js + Express

API Communication  
Axios

User Input → React Frontend
React → Backend API (/api/quote)
Backend → Meld Sandbox API
Backend → Returns quotes to frontend
Frontend → Displays provider quotes


The backend acts as a **proxy** so the Meld API key is never exposed in the browser.

---

## Project Structure
MELD-SANDBOX-DEMO
│
├── client
│ ├── src
│ │ ├── App.jsx
│ │ ├── App.css
│ │ └── main.jsx
│ ├── index.html
│ └── package.json
│
├── server
│ ├── index.js
│ ├── package.json
│ └── .env.example
│
├── screenshots
│ ├── ui_display.jpg
│ ├── Postman_Success.jpg
│ ├── Postman_quote1.jpg
│ ├── Postman_quote2.jpg
│ └── Screenshot_Terminal.jpg
│
└── README.md



client/ → React frontend UI  
server/ → Express backend proxy for the Meld API  
screenshots/ → Demo screenshots for the integration

---

## Features

- Retrieve crypto purchase quotes from the Meld Sandbox API
- Backend proxy to keep API credentials secure
- Form-based quote request parameters
- Provider quote display
- Error handling and loading states

---

## Running the Project

### 1. Install dependencies

Frontend

cd client
npm install


Backend
cd server
npm install


---

### 2. Configure environment variables

Create a `.env` file inside the `server` directory:
MELD_API_KEY=your_sandbox_api_key
MELD_VERSION=2026-02-03


---

### 3. Start the backend
cd server
npm run dev


Server runs at:
http://localhost:5050


---

### 4. Start the frontend
cd client
npm run dev


Frontend runs at: http://localhost:5173


---

## Development Notes

During development, Postman was used to verify the API request payload and response structure before integrating the frontend.

The UI was intentionally kept minimal to focus on demonstrating the **API integration flow and backend proxy pattern**.

---
## Screenshots

### Quote Request UI

![Quote UI](screenshots/UI_display.jpg)

### Quote Results

![Quotes](screenshots/Postman_quote1.jpg)
![Quotes](screenshots/Postman_quote2.jpg)

### API Debugging (Postman)

![Postman](screenshots/Postman_Success.jpg)

### Server Running

![Server](screenshots/Screenshot_Terminal.jpg)

## Author

Yuanyuan Zhou

