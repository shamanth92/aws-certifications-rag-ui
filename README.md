# AWS AI Practitioner RAG Frontend

A modern Angular application for AWS AI Practitioner certification preparation, featuring an AI-powered Q&A chat interface and exam question generator using Retrieval-Augmented Generation (RAG).

## Features

### 🤖 AI-Powered Chat
- Interactive Q&A interface for AWS AI Practitioner certification topics
- Real-time streaming responses for immediate feedback
- Conversation history maintained across questions
- Markdown rendering for formatted responses
- Smooth auto-scrolling to latest messages

### 📝 Exam Question Generator
- Generate practice exam questions on specific AWS AI topics
- Customizable number of questions
- Citation tracking for verification
- Real-time streaming of generated questions

## Tech Stack

- **Framework**: Angular 22.1.0
- **UI Components**: Angular Material
- **Styling**: TailwindCSS 4.3.3
- **Icons**: Lucide Angular
- **Markdown**: ngx-markdown
- **HTTP Client**: Native Fetch API with streaming support
- **Language**: TypeScript 6.0.2

## Prerequisites

- Node.js (npm 10.9.8 or higher)
- Backend API running at `http://localhost:8000`

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aws-ai-practitioner-rag-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Ensure the backend API is running at `http://localhost:8000/langchain/chat/rag/`

## Development

Start the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you modify source files.

## Project Structure

```
src/app/
├── features/
│   ├── chat/          # Q&A chat interface
│   ├── exam/          # Exam question generator
│   └── header/        # Application header
├── services/
│   └── chat.ts        # API service with streaming support
├── app.ts             # Root component
├── app.config.ts      # Application configuration
└── app.routes.ts      # Routing configuration
```

## Key Components

### Chat Component
- Handles conversational Q&A with RAG backend
- Maintains conversation context via `conversation_id`
- Streams responses in real-time for better UX
- Supports starting new conversations

### Exam Component
- Generates practice questions based on topics
- Each generation creates a new conversation
- Hides citations in UI while preserving them for verification
- Loading states for better user feedback

### Chat Service
- Uses native Fetch API for streaming responses
- Implements async generator pattern for chunk-by-chunk delivery
- Extracts conversation ID from response headers
- Supports both Q&A and exam modes

## API Integration

The application connects to a backend API with the following endpoint:

**POST** `http://localhost:8000/langchain/chat/rag/`

Request body:
```json
{
  "message": "Your question or topic",
  "mode": "qa" | "exam",
  "conversation_id": "uuid-string"
}
```

Response:
- Streaming text response
- `X-Conversation-Id` header for conversation tracking

## Building for Production

Build the project:
```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

## Testing

Run unit tests:
```bash
npm test
```

## Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run watch` - Build in watch mode
- `npm test` - Run unit tests

## Configuration

Backend API URL can be modified in:
- `src/app/services/chat.ts` (line 15)

## License

Private project for AWS AI Practitioner certification preparation.

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [TailwindCSS](https://tailwindcss.com)
- [AWS AI Practitioner Certification](https://aws.amazon.com/certification/certified-ai-practitioner/)
