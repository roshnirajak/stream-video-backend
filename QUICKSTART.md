# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

Run this command to install both backend and frontend dependencies:

```bash
npm run install-all
```

Or install them separately:

```bash
# Backend
npm install

# Frontend
cd frontend && npm install
```

### Step 2: Add a Video File

Place a `.mp4` video file in the `public/videos/` directory.

Example:
```
public/videos/sample.mp4
```

### Step 3: Run the Application

**Option A: Run everything together (Production mode)**

```bash
# Terminal 1 - Start backend
npm start

# The app will be available at http://localhost:3000
```

**Option B: Run in development mode (Recommended)**

```bash
# Terminal 1 - Start backend with auto-reload
npm run dev

# Terminal 2 - Start frontend dev server
npm run frontend

# The app will be available at http://localhost:5173
```

### Step 4: Open Your Browser

Navigate to:
- **Production**: `http://localhost:3000`
- **Development**: `http://localhost:5173`

## 🎯 Using the App

1. **Video Streaming**: The video player will automatically load videos from `public/videos/`
2. **Chat**: Enter your name when prompted, then start chatting in real-time
3. **Multiple Users**: Open multiple browser tabs to test the chat feature with multiple users

## 📦 Deployment

### Netlify (Frontend Only)

1. Build the frontend:
```bash
cd frontend && npm run build
```

2. Connect your GitHub repo to Netlify
3. Build settings:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/dist`
4. Add environment variable: `VITE_BACKEND_URL` = your backend URL

### Backend Deployment

Deploy to Railway, Render, or Heroku:

**Railway:**
```bash
railway login
railway init
railway up
```

**Render:**
- Connect GitHub repository
- Set build command: `npm install`
- Set start command: `npm start`

## 🔧 Troubleshooting

**Issue**: Videos not showing
- Solution: Make sure you have `.mp4` files in `public/videos/`

**Issue**: Chat not working
- Solution: Check that backend is running and socket connections are allowed

**Issue**: CORS errors
- Solution: Update `VITE_BACKEND_URL` environment variable

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
VITE_BACKEND_URL=http://localhost:3000
```

For production, update `VITE_BACKEND_URL` to your deployed backend URL.

