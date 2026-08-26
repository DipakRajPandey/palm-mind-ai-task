import Express from "express"
import config from "../src/config/config.js"
import authRouter from"../src/routes/auth.route.js"
import userRouter from "../src/routes/user.route.js"
import logger from "./middlewares/logger.js";
import bodyParser from "body-parser"
import databaseConnection from "./config/dbconnection.js";
import cors from "cors";
import  messageRouter from "../src/routes/message.route.js"
import {Server, Socket} from "socket.io"
import http from "http"

const app=Express();


const server = http.createServer  (app);
const io=new Server(server,{
     cors:{origin: "http://localhost:5173",
        credentials: true,
     }
    })

const ROOM="Group"
io.on('connection',(Socket)=>{
    console.log("a user connected",Socket.id)
  Socket.on('joinGroup',async(username)=>{
    console.log(`${username} is joining the group`)
    await Socket.join(ROOM)
  })


// for message 
Socket.on("sendMessage", (messageData) => {
    console.log("New message received on server:", messageData);

    
    Socket.to(ROOM).emit("receiveMessage", messageData);

   
  });



})



 databaseConnection()
app.use(bodyParser.json())
app.use(logger)
app.use(cors({
        origin: "http://localhost:5173",
        credentials: true,
    }));
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)

server.listen(config.port,()=>{
    console.log(`Server started at port ${config.port} `)
})