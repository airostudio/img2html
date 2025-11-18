# AI Image to HTML Converter

An intelligent web application that converts design images into clean, semantic HTML and CSS code using AI vision technology.

## Features

- **AI-Powered Conversion**: Leverages Claude's vision capabilities to analyze design images
- **Drag & Drop Upload**: Simple and intuitive image upload interface
- **Live Preview**: See the generated HTML rendered in real-time
- **Clean Code Generation**: Produces semantic, well-structured HTML and CSS
- **Export Options**: Copy or download the generated code
- **Multiple Format Support**: Accepts JPG, PNG, WebP, and GIF images

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Modern CSS with responsive design

### Backend
- Node.js with Express
- TypeScript for type safety
- Anthropic Claude API for AI vision
- Multer for file uploads

## Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd img2html

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Anthropic API key
ANTHROPIC_API_KEY=your_actual_api_key_here
```

### 3. Run the Application

```bash
# Terminal 1 - Start the backend (from backend directory)
cd backend
npm run dev

# Terminal 2 - Start the frontend (from frontend directory)
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Usage

1. **Upload an Image**: Drag and drop a design image or click to browse
2. **AI Analysis**: The AI will analyze your image and generate HTML/CSS
3. **Preview**: View the generated website in the preview pane
4. **Export**: Copy the code or download it as files

## Project Structure

```
img2html/
├── backend/              # Express API server
│   ├── src/
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic & AI integration
│   │   ├── middleware/  # Express middleware
│   │   ├── types/       # TypeScript types
│   │   └── index.ts     # Entry point
│   └── package.json
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API client
│   │   ├── types/       # TypeScript types
│   │   └── App.tsx      # Main component
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/convert` - Convert an image to HTML
- `GET /api/health` - Health check endpoint

## Development

### Backend

```bash
cd backend
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Run production build
```

### Frontend

```bash
cd frontend
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
