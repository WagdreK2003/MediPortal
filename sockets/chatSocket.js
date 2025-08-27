// Basic chat socket initialization
export const ChatSocket = (io, socket) => {
  // Example chat event
  socket.on('chatMessage', (msg) => {
    io.emit('chatMessage', msg);
  });
};
// Simple WebRTC signaling using Socket.io
export const videoSocket = (io, socket) => {
  // Join a video room
  socket.on('joinVideo', ({ roomId }) => {
    socket.join(roomId);
    socket.to(roomId).emit('userJoined', { socketId: socket.id });
  });

  // Forward WebRTC offer
  socket.on('offer', ({ roomId, sdp }) => {
    socket.to(roomId).emit('offer', { sdp, from: socket.id });
  });

  // Forward WebRTC answer
  socket.on('answer', ({ roomId, sdp }) => {
    socket.to(roomId).emit('answer', { sdp, from: socket.id });
  });

  // Forward ICE candidates
  socket.on('iceCandidate', ({ roomId, candidate }) => {
    socket.to(roomId).emit('iceCandidate', { candidate, from: socket.id });
  });

  // User leaves
  socket.on('disconnect', () => {
    io.emit('userDisconnected', { socketId: socket.id });
  });
};