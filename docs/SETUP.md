# Setup Guide

This guide will help you set up the AI Image to HTML Converter on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Anthropic API Key** - [Get one here](https://console.anthropic.com/)

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd img2html
```

### 2. Install Dependencies

#### Backend

```bash
cd backend
npm install
```

This will install all necessary backend dependencies including:
- Express.js
- TypeScript
- Anthropic SDK
- Multer (for file uploads)
- CORS

#### Frontend

```bash
cd ../frontend
npm install
```

This will install all necessary frontend dependencies including:
- React
- TypeScript
- Vite
- Axios

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cd ..
cp .env.example .env
```

Edit the `.env` file and add your Anthropic API key:

```env
# Backend Configuration
PORT=5000
NODE_ENV=development

# Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-api03-xxx  # Replace with your actual API key

# File Upload Settings
MAX_FILE_SIZE=10485760
ALLOWED_FORMATS=jpg,jpeg,png,webp,gif

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Important:** Never commit your `.env` file to version control. It's already included in `.gitignore`.

### 4. Start the Development Servers

You'll need two terminal windows/tabs:

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

You should see:
```
╔════════════════════════════════════════════════╗
║  AI Image to HTML Converter API                ║
║  Server running on http://localhost:5000       ║
╚════════════════════════════════════════════════╝
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 5. Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

## Troubleshooting

### API Key Issues

If you see errors about the API key:

1. Verify your API key is correct in `.env`
2. Make sure there are no extra spaces or quotes around the key
3. Restart the backend server after updating `.env`

### Port Already in Use

If port 5000 or 5173 is already in use:

**Backend:**
Change `PORT` in `.env`:
```env
PORT=5001
```

**Frontend:**
Change the port in `frontend/vite.config.ts`:
```typescript
server: {
  port: 5174,
  // ...
}
```

### CORS Errors

If you see CORS errors:

1. Ensure `FRONTEND_URL` in `.env` matches your frontend URL
2. Restart the backend server
3. Clear browser cache

### Module Not Found

If you see "module not found" errors:

1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Ensure you're in the correct directory (backend or frontend)

### TypeScript Errors

If you see TypeScript compilation errors:

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## Production Build

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

## Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Backend server port | 5000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `ANTHROPIC_API_KEY` | Claude API key | - | Yes |
| `MAX_FILE_SIZE` | Max upload size in bytes | 10485760 (10MB) | No |
| `ALLOWED_FORMATS` | Allowed image formats | jpg,jpeg,png,webp,gif | No |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 | No |

## Next Steps

- Check out the [API Documentation](./API.md) to understand the endpoints
- Read the [Architecture Guide](./ARCHITECTURE.md) to understand the system design
- Start converting images to HTML!

## Getting Help

If you encounter issues:

1. Check this troubleshooting guide
2. Review the error messages in the browser console and terminal
3. Ensure all prerequisites are installed and up to date
4. Create an issue on GitHub with detailed error information
