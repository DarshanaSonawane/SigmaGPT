# SigmaGPT 🧠💬

A ChatGPT-inspired AI chatbot built with JavaScript. SigmaGPT is a personal project to learn how large language model APIs work by building a fully functional chat interface from scratch.

---

## About

SigmaGPT replicates the core experience of ChatGPT — users can type a message, send it to an AI model via API, and receive intelligent responses in a clean chat UI. This project helped me understand prompt handling, API integration, and building conversational interfaces.

---

## Features

- 💬 Real-time AI chat interface
- 🔄 Conversation history (multi-turn chat)
- ⚡ Streaming responses for a live typing effect
- 🎨 Clean, responsive chat UI
- 🔐 Secure API key handling via environment variables

---

## Tech Stack

| Layer    | Technology                     |
|----------|--------------------------------|
| Frontend | HTML, CSS, JavaScript / React  |
| Backend  | Node.js, Express.js            |
| AI API   | OpenAI API / Google Gemini     |
| Tools    | dotenv, axios / node-fetch     |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- An API key from [OpenAI](https://platform.openai.com/) or [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/DarshanaSonawane/SigmaGPT.git
   cd SigmaGPT
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   PORT=5000
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Start the app**

   ```bash
   npm start
   ```

5. Open your browser and visit `http://localhost:5000`

---

## Project Structure

```
SigmaGPT/
├── public/             # Frontend (HTML, CSS, JS)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server/             # Backend (Node.js / Express)
│   ├── index.js        # Entry point
│   └── routes/
│       └── chat.js     # Chat API route
├── .env                # Environment variables (not committed)
├── package.json
└── README.md
```

---

## How It Works

1. User types a message in the chat input
2. The frontend sends the message to the Express backend
3. The backend forwards it to the OpenAI / Gemini API with conversation history
4. The AI response is streamed back and displayed in the chat UI

---

## What I Learned

- How to integrate OpenAI / Gemini API with Node.js
- Managing multi-turn conversation context
- Building a real-time streaming chat UI
- Keeping API keys secure on the server side
- Designing a chat interface from scratch

---

## Screenshots

> _Add your screenshots here_

---

## Future Improvements

- [ ] User authentication and saved chat history
- [ ] Support for multiple AI models
- [ ] Markdown rendering for code blocks
- [ ] Dark / light mode toggle
- [ ] Deploy to Vercel or Render

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**Darshana Sonawane**  
[GitHub](https://github.com/DarshanaSonawane)
