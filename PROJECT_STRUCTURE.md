# Project Structure

## 📁 Directory Layout

```
stream-video-app/
│
├── server.js                    # Express backend with Socket.IO
├── package.json                 # Backend dependencies
├── .gitignore                   # Git ignore rules
├── README.md                    # Full documentation
├── QUICKSTART.md               # Quick start guide
├── env.example                 # Environment variables template
├── netlify.toml               # Netlify configuration
├── render.yaml                # Render deployment config
├── Procfile                   # Heroku/Railway config
│
├── public/                     # Static files
│   └── videos/                # Video files directory
│       ├── .gitkeep
│       └── README.md
│
└── frontend/                   # React + Vite frontend
    ├── package.json
    ├── vite.config.js
    ├── index.html
    │
    └── src/
        ├── main.jsx           # React entry point
        ├── App.jsx            # Main app component
        ├── index.css          # Global styles
        │
        └── components/
            ├── VideoPlayer.jsx  # Video streaming component
            └── Chat.jsx         # WebSocket chat component
```

## 🔧 Key Files Explained

### Backend Files

**server.js**
- Express server with CORS support
- WebSocket connection handling with Socket.IO
- Video streaming with HTTP range requests
- REST API endpoints for video list

**package.json**
- Backend dependencies (express, socket.io)
- NPM scripts for development and deployment
- Auto-install frontend dependencies

### Frontend Files

**frontend/src/App.jsx**
- Main application component
- Fetches available videos
- Renders video player and chat components

**frontend/src/components/VideoPlayer.jsx**
- HTML5 video player with controls
- Dynamic video source loading
- Video selection interface

**frontend/src/components/Chat.jsx**
- Real-time chat with Socket.IO client
- Username input on first load
- Message history loading
- Auto-scroll to latest messages

**frontend/vite.config.js**
- Vite configuration with React plugin
- Development proxy for API and WebSocket
- Build configuration

## 🌐 Deployment Files

**netlify.toml**: Configuration for Netlify frontend deployment
**render.yaml**: Configuration for Render backend deployment
**Procfile**: Configuration for Heroku/Railway backend deployment

## 🚀 How It Works

### Video Streaming
1. Backend serves videos from `public/videos/` directory
2. Uses HTTP range requests for seeking support
3. Frontend fetches available videos via `/api/videos`
4. HTML5 video element with controls for playback

### Chat System
1. Socket.IO establishes WebSocket connection
2. Clients can send and receive messages in real-time
3. Message history is sent to new connections
4. Each message includes username, text, and timestamp

### Development
- Backend runs on port 3000
- Frontend runs on port 5173 (Vite dev server)
- Proxy configuration routes API calls to backend
- Hot module replacement for fast development

### Production
- Frontend builds to static files in `frontend/dist/`
- Backend serves the built frontend files
- Environment variables for configuration
- CORS configured for cross-origin requests

## 📝 Notes

- Videos are served from the backend, not bundled in the frontend
- WebSocket connections require persistent backend (not serverless)
- Frontend can be deployed separately to Netlify
- Backend must be deployed to a service supporting WebSockets

