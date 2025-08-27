import express from 'express';
import http from 'http';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { Server as SocketIOServer } from 'socket.io';


import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import { ChatSocket } from './sockets/chatSocket.js';
import { videoSocket} from './sockets/videoSocket.js';
import errorMiddleware from './middleware/errorMiddleware.js';


dotenv.config();
const app = express();
const server = http.createServer(app);


// Socket.IO
const io = new SocketIOServer(server, {
cors: { origin: process.env.CLIENT_ORIGIN || '*', methods: ['GET','POST'], credentials: true }
});


// Connect DB

// Connect DB
try {
  connectDB();
  console.log("Database connected (or trying to connect)...");
} catch (err) {
  console.error("Database connection failed:", err.message);
}


// Core middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));


// Health route
app.get('/', (req, res) => res.json({ ok: true, name: 'MediPortal API' }));


// REST routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/video', videoRoutes);


// Error handler
app.use(errorMiddleware);



// Init sockets using connection event
io.on('connection', (socket) => {
  ChatSocket(io, socket);
  videoSocket(io, socket);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`MediPortal API running on http://localhost:${PORT}`);
  console.log("Server loaded successfully");
});