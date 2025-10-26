const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;

// CORS middleware for Express (not Socket.IO)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Middleware
app.use(express.json());

// IMPORTANT: API routes must be defined BEFORE static files
// to prevent conflicts with /video/ and /api/ routes

// Store messages
const messages = [];
const connectedUsers = new Set();

// Chat WebSocket connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  connectedUsers.add(socket.id);

  // Send chat history to new user
  socket.emit('chat-history', messages);

  // Handle new message
  socket.on('send-message', (data) => {
    const message = {
      id: Date.now(),
      username: data.username || 'Anonymous',
      text: data.text,
      timestamp: new Date().toISOString()
    };
    messages.push(message);
    
    // Broadcast to all users
    io.emit('new-message', message);
  });

  // Video synchronization events
  socket.on('video-play', () => {
    console.log('Video play event from user:', socket.id);
    // Broadcast to all other users
    socket.broadcast.emit('video-play');
  });

  socket.on('video-pause', () => {
    console.log('Video pause event from user:', socket.id);
    // Broadcast to all other users
    socket.broadcast.emit('video-pause');
  });

  socket.on('video-seek', (data) => {
    console.log('Video seek event from user:', socket.id, 'to time:', data.time);
    // Broadcast to all other users
    socket.broadcast.emit('video-seek', data);
  });

  socket.on('video-timeupdate', (data) => {
    // Broadcast to all other users
    socket.broadcast.emit('video-timeupdate', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    connectedUsers.delete(socket.id);
  });
});

// Video streaming endpoint
app.get('/video/:filename', (req, res) => {
  const filename = req.params.filename;
  const videoPath = path.join(__dirname, 'public', 'videos', filename);
  
  if (!fs.existsSync(videoPath)) {
    return res.status(404).json({ error: 'Video not found' });
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'video/mp4',
    };
    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
});

// Get available videos
app.get('/api/videos', (req, res) => {
  const videosDir = path.join(__dirname, 'public', 'videos');
  
  if (!fs.existsSync(videosDir)) {
    return res.json([]);
  }

  const files = fs.readdirSync(videosDir)
    .filter(file => file.endsWith('.mp4'))
    .map(file => ({
      name: file,
      path: `/video/${file}`
    }));
    console.log(files);

  res.json(files);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', users: connectedUsers.size });
});

// Serve static files AFTER API routes
app.use(express.static('public'));

// Serve frontend for production (if built)
app.get('*', (req, res) => {
  // This will be handled by the frontend in production
  res.status(404).json({ error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Backend API: http://localhost:${PORT}`);
  console.log(`Frontend dev: http://localhost:5173`);
  console.log(`\nTo access the app, open: http://localhost:5173`);
});

