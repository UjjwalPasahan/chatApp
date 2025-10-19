import express from "express"
import http from "http"
import { Server } from "socket.io";
import dotenv from "dotenv"
import { addMsgToConversation } from "./controllers/msgController.js";
import cors from 'cors'

dotenv.config();
const PORT = process.env.PORT || 5002;

let userSocketMap = {}
const app = express();
const server = http.createServer(app);

// CORS Configuration - MUST be before routes
app.use(cors({
    origin: 'http://localhost:5173', // Your frontend URL
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Content-Length', 'Content-Type']
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const io = new Server(server, {
   cors: {
       origin: 'http://localhost:5173',
       credentials: true,
       methods: ['GET', 'POST']
   }
});

io.on('connection', (socket) => {
   const username = socket.handshake.query.username;
   console.log('Username of connected client:', username);

   userSocketMap[username] = socket;

   socket.on('chat msg', (msg) => {
       const receiverSocket = userSocketMap[msg.receiver];
       console.log(msg.sender)
       console.log(msg.text)
       console.log(msg.receiver)
       if(receiverSocket) {
         	receiverSocket.emit('chat msg', msg);
       }
       addMsgToConversation([msg.sender, msg.receiver],
         {
           text: msg.text,
           sender:msg.sender,
           receiver:msg.receiver
         });
   });

   socket.on('disconnect', () => {
       console.log('User disconnected:', username);
       delete userSocketMap[username];
   });
});

import msgsRouter from './routes/msgsRoutes.js'
import { connectionInstance } from "./db/connectToDB.js";

app.use('/msgs', msgsRouter);

app.get('/', (req, res) => {
   res.send("Welcome to HHLD Chat App!");
});

server.listen(PORT, () => {
   connectionInstance()
   console.log(`Server is running at ${PORT}`);
})