# Architecture Documentation

This document provides an overview of the AI Image to HTML Converter's architecture, design decisions, and system components.

## System Overview

The AI Image to HTML Converter is a full-stack web application that uses AI vision technology to analyze design images and generate corresponding HTML and CSS code.

```
┌─────────────┐      ┌─────────────┐      ┌──────────────┐
│             │      │             │      │              │
│  Frontend   │─────▶│   Backend   │─────▶│  Claude AI   │
│  (React)    │      │  (Express)  │      │   (Vision)   │
│             │◀─────│             │◀─────│              │
└─────────────┘      └─────────────┘      └──────────────┘
```

## Technology Stack

### Frontend
- **React 18**: UI framework
- **TypeScript**: Type safety and better developer experience
- **Vite**: Fast build tool and development server
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with CSS variables

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web application framework
- **TypeScript**: Type-safe server code
- **Multer**: File upload middleware
- **Anthropic SDK**: Claude AI integration

### AI/ML
- **Claude 3.5 Sonnet**: Vision-capable language model
- **Vision API**: Image analysis and code generation

## Project Structure

```
img2html/
├── backend/                 # Backend API server
│   ├── src/
│   │   ├── index.ts        # Entry point, Express setup
│   │   ├── routes/         # API route handlers
│   │   │   └── convert.ts  # Conversion endpoints
│   │   ├── services/       # Business logic
│   │   │   └── claudeService.ts  # AI integration
│   │   ├── middleware/     # Express middleware
│   │   │   └── upload.ts   # File upload config
│   │   └── types/          # TypeScript definitions
│   │       └── index.ts    # Shared types
│   ├── uploads/            # Temporary file storage
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── App.tsx        # Main application component
│   │   ├── App.css        # Application styles
│   │   ├── main.tsx       # React entry point
│   │   ├── services/      # API client
│   │   │   └── api.ts     # Backend API calls
│   │   └── types/         # TypeScript definitions
│   │       └── index.ts   # Shared types
│   ├── public/            # Static assets
│   ├── package.json
│   └── vite.config.ts
│
├── docs/                  # Documentation
│   ├── API.md            # API reference
│   ├── ARCHITECTURE.md   # This file
│   └── SETUP.md          # Setup guide
│
├── .env.example          # Environment template
├── .gitignore
└── README.md
```

## Component Architecture

### Frontend Components

```
App (Main Container)
├── Header
│   ├── Title
│   └── Description
│
├── Main Content
│   ├── Upload Section (when no result)
│   │   ├── Drag & Drop Area
│   │   ├── File Preview
│   │   ├── Convert Button
│   │   └── Error Display
│   │
│   └── Result Section (after conversion)
│       ├── Result Header
│       ├── Tab Navigation
│       │   ├── Preview Tab
│       │   ├── HTML Tab
│       │   └── CSS Tab
│       └── Tab Content
│           ├── Preview Frame (iframe)
│           └── Code Display
│               ├── Code Header (with actions)
│               └── Code Block
│
└── Footer
```

### Backend Architecture

```
HTTP Request
    ↓
Express Server
    ↓
CORS Middleware
    ↓
Route Handler (/api/convert)
    ↓
Multer Middleware (file upload)
    ↓
Controller Logic
    ↓
Claude Service
    ↓
[Image Processing]
    ├── Read file
    ├── Convert to base64
    └── Validate format
    ↓
[AI Processing]
    ├── Create prompt
    ├── Call Claude API
    └── Parse response
    ↓
[Response Generation]
    ├── Extract HTML/CSS
    ├── Create preview
    └── Clean up files
    ↓
HTTP Response
```

## Data Flow

### Image Conversion Flow

1. **User Interaction**
   - User selects or drags an image file
   - Frontend validates file type and size
   - Preview is displayed

2. **Upload Request**
   - File is sent via FormData
   - Axios makes POST request to `/api/convert`
   - Request includes image file

3. **Backend Processing**
   - Multer saves file temporarily
   - File is validated (type, size)
   - File path is passed to Claude Service

4. **AI Analysis**
   - Image is read and converted to base64
   - Structured prompt is created
   - Claude API is called with:
     - Base64 image data
     - Detailed conversion instructions
   - Response is parsed for HTML/CSS

5. **Response Generation**
   - HTML and CSS are extracted
   - Complete preview HTML is generated
   - Temporary file is deleted
   - Response is sent to frontend

6. **Display Results**
   - Frontend receives HTML, CSS, and preview
   - User can switch between tabs
   - Code can be copied or downloaded

## API Design

### RESTful Principles

- **Resource-based URLs**: `/api/convert`, `/api/refine`
- **HTTP Methods**: POST for creation/modification
- **Status Codes**: Appropriate HTTP status codes
- **JSON Responses**: Consistent response format

### Response Format

```typescript
interface ConversionResponse {
  success: boolean;
  html?: string;
  css?: string;
  preview?: string;
  error?: string;
  details?: string;
}
```

## Security Considerations

### Current Implementation

1. **File Validation**
   - Type checking (MIME type)
   - Size limits (10MB default)
   - Allowed formats whitelist

2. **CORS Protection**
   - Configured origin restrictions
   - Credentials support

3. **File Cleanup**
   - Temporary files deleted after processing
   - No persistent storage of uploads

4. **Error Handling**
   - Sanitized error messages
   - No sensitive information leakage

### Recommended Enhancements

1. **Authentication**
   - API key authentication
   - JWT tokens for user sessions
   - Rate limiting per user

2. **Input Sanitization**
   - File content scanning
   - Malware detection
   - Image format verification

3. **API Security**
   - Rate limiting (prevent abuse)
   - Request throttling
   - API key rotation

4. **Code Generation Safety**
   - HTML/CSS sanitization
   - XSS prevention in generated code
   - Content Security Policy

## Performance Considerations

### Current Optimizations

1. **Frontend**
   - Code splitting (Vite)
   - Lazy loading
   - Optimized bundle size

2. **Backend**
   - Async/await for non-blocking I/O
   - File streaming
   - Immediate file cleanup

3. **API**
   - Efficient file handling
   - Minimal data transfer

### Potential Improvements

1. **Caching**
   - Redis for conversion results
   - Browser caching headers
   - CDN for static assets

2. **Image Processing**
   - Image compression before upload
   - Resize large images
   - Format conversion

3. **Database**
   - Store conversion history
   - User preferences
   - Analytics

4. **Scaling**
   - Horizontal scaling with load balancer
   - Queue system for processing
   - Microservices architecture

## AI Integration

### Claude API Configuration

```typescript
model: 'claude-3-5-sonnet-20241022'
max_tokens: 4096
```

### Prompt Engineering

The system uses a carefully crafted prompt that:
- Instructs Claude to analyze the image
- Specifies output format (HTML/CSS)
- Enforces best practices
- Requests semantic HTML
- Ensures responsive design

### Response Parsing

- Regular expressions extract code blocks
- HTML and CSS are separated
- Validation ensures required content

## Error Handling

### Frontend

```typescript
try {
  const response = await convertImageToHTML(file);
  if (response.success) {
    // Handle success
  } else {
    // Display error message
  }
} catch (error) {
  // Network or unexpected errors
}
```

### Backend

```typescript
try {
  // Process request
} catch (error) {
  // Log error
  // Clean up resources
  // Return error response
}
```

## Deployment Architecture

### Development

```
localhost:5173 (Frontend - Vite Dev Server)
      ↓
localhost:5000 (Backend - Express + ts-node)
      ↓
Anthropic API (Cloud)
```

### Production (Recommended)

```
CDN (Static Frontend)
      ↓
Load Balancer
      ↓
App Servers (Node.js)
      ↓
Redis Cache
      ↓
Anthropic API
```

## Future Enhancements

### Planned Features

1. **User Accounts**
   - Save conversion history
   - Favorite designs
   - Usage analytics

2. **Advanced Features**
   - Multiple framework outputs (React, Vue, etc.)
   - Tailwind CSS generation
   - Component extraction

3. **Collaboration**
   - Share conversions
   - Team workspaces
   - Comments and feedback

4. **AI Improvements**
   - Fine-tuning for better accuracy
   - Style guide adherence
   - Accessibility improvements

### Scalability Roadmap

1. **Phase 1**: Current implementation
2. **Phase 2**: Add caching and database
3. **Phase 3**: Queue system for processing
4. **Phase 4**: Microservices architecture
5. **Phase 5**: Multi-region deployment

## Development Workflow

### Local Development

1. Backend runs with `nodemon` (hot reload)
2. Frontend runs with Vite (HMR)
3. Changes are instantly reflected

### Build Process

1. TypeScript compilation
2. Code bundling (Vite)
3. Minification and optimization
4. Asset optimization

### Testing Strategy

- Unit tests for services
- Integration tests for API
- E2E tests for user flows
- Visual regression testing

## Monitoring and Logging

### Current Logging

- Console logging for errors
- Request logging
- AI API call logging

### Recommended Monitoring

- Application Performance Monitoring (APM)
- Error tracking (Sentry, Rollbar)
- Usage analytics
- API health checks

## Conclusion

This architecture provides a solid foundation for the AI Image to HTML Converter. It's designed to be:

- **Scalable**: Easy to add features and scale
- **Maintainable**: Clear separation of concerns
- **Performant**: Optimized for speed
- **Secure**: Following security best practices
- **Developer-Friendly**: Good DX with TypeScript and modern tools

The modular design allows for easy extension and modification as requirements evolve.
