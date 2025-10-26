# Video Stream & Chat Application

A full-stack application with video streaming and real-time chat features.

## Features

- 🎬 **Video Streaming**: Stream videos from the server with HTTP range request support
- 💬 **Real-time Chat**: WebSocket-powered live chat functionality
- 🎨 **Modern UI**: Beautiful, responsive interface with gradient backgrounds
- ⚡ **Fast Development**: React + Vite for lightning-fast development
- 🚀 **Netlify Compatible**: Frontend can be deployed to Netlify

## Project Structure

```
stream-video-app/
├── server.js              # Express backend server
├── package.json           # Backend dependencies
├── frontend/              # React frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── VideoPlayer.jsx
│   │       └── Chat.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── public/videos/        # Place your video files here
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install backend dependencies:**
```bash
npm install
```

2. **Install frontend dependencies:**
```bash
cd frontend
npm install
cd ..
```

### Add Video Files

Place your `.mp4` video files in the `public/videos/` directory.

### Running Locally

#### Development Mode

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`

#### Production Mode

Build and start:

```bash
npm run deploy
```

Backend runs on port 3000. Access at `http://localhost:3000`

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
VITE_BACKEND_URL=http://localhost:3000
PORT=3000
```

## Deployment

### Netlify (Frontend)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Set environment variable:
   - Key: `VITE_BACKEND_URL`
   - Value: Your backend URL (e.g., `https://your-backend.herokuapp.com`)

### Backend Deployment

Deploy the backend to platforms like:
- **Railway**: `railway up`
- **Render**: Connect GitHub repo
- **Heroku**: `git push heroku main`

### Recommended Setup

1. Deploy backend to Railway/Render
2. Deploy frontend to Netlify
3. Update `VITE_BACKEND_URL` in Netlify with your backend URL

## API Endpoints

### Backend Endpoints

- `GET /api/videos` - Get list of available videos
- `GET /video/:filename` - Stream video file
- `GET /api/health` - Health check
- WebSocket connection for chat

### Frontend Routes

- `/` - Main app with video player and chat

## Technologies

### Backend
- Node.js
- Express
- Socket.IO
- HTTP Range Requests

### Frontend
- React
- Vite
- Socket.IO Client

## Features Details

### Video Streaming
- HTTP range request support for seamless seeking
- Automatic video detection from the server
- Multiple video support with easy switching

### Chat System
- Real-time messaging with WebSockets
- Message history loading
- User identification
- Timestamp display
- Auto-scroll to latest message

## Troubleshooting

### Videos not showing

- Make sure video files are in `public/videos/` folder
- Video files must be `.mp4` format
- Check that backend is running

### Chat not working

- Verify WebSocket connection in browser console
- Ensure backend URL is correct
- Check for CORS issues

### Development proxy issues

- Make sure backend is running on port 3000
- Check `vite.config.js` proxy configuration

## License

MIT

