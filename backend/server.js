const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true
}));
app.use(express.json());
app.use(express.static('public'));

// Store active rooms and their participants
const rooms = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join a room for file transfer
  socket.on('join-room', ({ roomId, username }) => {
    console.log(`User ${username} (${socket.id}) joining room: ${roomId}`);
    
    socket.join(roomId);
    
    // Initialize room if it doesn't exist
    if (!rooms.has(roomId)) {
      rooms.set(roomId, {
        participants: new Set(),
        fileInfo: null,
        createdAt: Date.now()
      });
    }
    
    const room = rooms.get(roomId);
    room.participants.add(socket.id);
    
    // Store user info
    socket.roomId = roomId;
    socket.username = username;
    
    // Notify other participants in the room
    socket.to(roomId).emit('user-joined', {
      id: socket.id,
      username: username
    });
    
    // Send room info to the joining user
    socket.emit('room-info', {
      roomId: roomId,
      participants: Array.from(room.participants).length,
      fileInfo: room.fileInfo
    });
    
    console.log(`Room ${roomId} now has ${room.participants.size} participants`);
  });

  // Handle file info sharing
  socket.on('file-info', ({ roomId, fileInfo }) => {
    console.log(`File info received for room ${roomId}:`, fileInfo.name);
    
    if (rooms.has(roomId)) {
      rooms.get(roomId).fileInfo = fileInfo;
      
      // Broadcast file info to all participants in the room
      io.to(roomId).emit('file-info-update', fileInfo);
    }
  });

  // WebRTC signaling
  socket.on('offer', (data) => {
    console.log(`Offer from ${socket.id} to ${data.target}`);
    socket.to(data.target).emit('offer', {
      offer: data.offer,
      from: socket.id
    });
  });

  socket.on('answer', (data) => {
    console.log(`Answer from ${socket.id} to ${data.target}`);
    socket.to(data.target).emit('answer', {
      answer: data.answer,
      from: socket.id
    });
  });

  socket.on('ice-candidate', (data) => {
    console.log(`ICE candidate from ${socket.id} to ${data.target}`);
    socket.to(data.target).emit('ice-candidate', {
      candidate: data.candidate,
      from: socket.id
    });
  });

  // Transfer progress updates
  socket.on('transfer-progress', (data) => {
    socket.to(data.roomId).emit('transfer-progress', {
      progress: data.progress,
      bytesTransferred: data.bytesTransferred,
      speed: data.speed,
      from: socket.id
    });
  });

  // Transfer status updates
  socket.on('transfer-status', (data) => {
    socket.to(data.roomId).emit('transfer-status', {
      status: data.status,
      message: data.message,
      from: socket.id
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
    
    if (socket.roomId && rooms.has(socket.roomId)) {
      const room = rooms.get(socket.roomId);
      room.participants.delete(socket.id);
      
      // Notify other participants
      socket.to(socket.roomId).emit('user-left', {
        id: socket.id,
        username: socket.username
      });
      
      // Clean up empty rooms
      if (room.participants.size === 0) {
        rooms.delete(socket.roomId);
        console.log(`Room ${socket.roomId} deleted (empty)`);
      } else {
        console.log(`Room ${socket.roomId} now has ${room.participants.size} participants`);
      }
    }
  });

  // Error handling
  socket.on('error', (error) => {
    console.error(`Socket error for ${socket.id}:`, error);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    rooms: rooms.size,
    connections: io.engine.clientsCount,
    environment: process.env.NODE_ENV || 'development'
  });
});

// Get server stats
app.get('/stats', (req, res) => {
  const stats = {
    rooms: rooms.size,
    connections: io.engine.clientsCount,
    activeRooms: Array.from(rooms.entries()).map(([roomId, room]) => ({
      roomId,
      participants: room.participants.size,
      hasFileInfo: !!room.fileInfo,
      createdAt: room.createdAt
    }))
  };
  
  res.json(stats);
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'PeerDrop Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

// Clean up old rooms (older than 1 hour)
setInterval(() => {
  const now = Date.now();
  const oneHour = 60 * 60 * 1000;
  
  for (const [roomId, room] of rooms.entries()) {
    if (now - room.createdAt > oneHour && room.participants.size === 0) {
      rooms.delete(roomId);
      console.log(`Cleaned up old room: ${roomId}`);
    }
  }
}, 10 * 60 * 1000); // Check every 10 minutes

// Start server
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🚀 PeerDrop Signaling Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📈 Stats: http://localhost:${PORT}/stats`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
