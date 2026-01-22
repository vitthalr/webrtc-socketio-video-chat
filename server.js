const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Store rooms and their participants
const rooms = new Map();

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join a room
  socket.on('join-room', ({ roomId, userName }) => {
    socket.join(roomId);
    socket.roomId = roomId;
    socket.userName = userName;

    if (!rooms.has(roomId)) {
      rooms.set(roomId, new Set());
    }
    rooms.get(roomId).add(socket.id);

    // Notify others in the room
    socket.to(roomId).emit('user-joined', {
      peerId: socket.id,
      userName: userName
    });

    // Send list of existing peers to the new user
    const peers = Array.from(rooms.get(roomId)).filter(id => id !== socket.id);
    socket.emit('existing-peers', peers);

    console.log(`${userName} joined room ${roomId}. Peers:`, peers);
  });

  // WebRTC signaling: offer
  socket.on('offer', ({ to, offer }) => {
    console.log('Relaying offer from', socket.id, 'to', to);
    io.to(to).emit('offer', {
      from: socket.id,
      offer: offer,
      userName: socket.userName
    });
  });

  // WebRTC signaling: answer
  socket.on('answer', ({ to, answer }) => {
    console.log('Relaying answer from', socket.id, 'to', to);
    io.to(to).emit('answer', {
      from: socket.id,
      answer: answer
    });
  });

  // WebRTC signaling: ICE candidate
  socket.on('ice-candidate', ({ to, candidate }) => {
    io.to(to).emit('ice-candidate', {
      from: socket.id,
      candidate: candidate
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    if (socket.roomId && rooms.has(socket.roomId)) {
      rooms.get(socket.roomId).delete(socket.id);
      
      // Notify others
      socket.to(socket.roomId).emit('user-left', {
        peerId: socket.id
      });

      // Clean up empty rooms
      if (rooms.get(socket.roomId).size === 0) {
        rooms.delete(socket.roomId);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
