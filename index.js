const http = require('http');
const express = require('express');
const app = express();
const path = require('path');
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

// Middleware: serve static files
app.use(express.static(path.resolve('./public')));

// Route
app.get('/', (req, res) => {
  res.sendFile(path.resolve('./public/index.html'));
});

// Socket.IO connection
io.on('connection', (socket) => {
    socket.on('chat message', (msg) => {
    console.log('Message received:', msg);
    io.emit('chat message', msg); // Broadcast the message to all clients
  });
  socket.on('disconnect', () => {
    console.log('User disconnected', socket.id);
  });
});

// Server listen
server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
