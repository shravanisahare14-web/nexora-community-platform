import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import http from "http"

import { Server } from "socket.io"

import connectDB from "./config/db.js"

import authRoutes from "./routes/authRoutes.js"
import postRoutes from "./routes/postRoutes.js"

dotenv.config()

connectDB()

const app = express()

const server = http.createServer(app)

/* SOCKET.IO */

const io = new Server(server,{

  cors:{
    origin:"http://localhost:5173",
    methods:["GET","POST"]
  }

})

/* MIDDLEWARE */

app.use(cors())

app.use(express.json())

/* ROUTES */

app.use(
  "/api/auth",
  authRoutes
)

app.use(
  "/api/posts",
  postRoutes
)

/* TEST ROUTE */

app.get("/",(req,res)=>{

  res.json({
    message:"Nexora Backend Running"
  })

})

/* SOCKET EVENTS */

io.on("connection",(socket)=>{

  console.log("User Connected")

  /* SEND MESSAGE */

  socket.on("send_message",(data)=>{

    io.emit(
      "receive_message",
      data
    )

  })

  /* TYPING */

  socket.on("typing",(name)=>{

    socket.broadcast.emit(
      "user_typing",
      name
    )

  })

  socket.on("stop_typing",()=>{

    socket.broadcast.emit(
      "user_stop_typing"
    )

  })

  /* DISCONNECT */

  socket.on("disconnect",()=>{

    console.log("User Disconnected")

  })

})

/* SERVER */

const PORT = process.env.PORT || 5000

server.listen(PORT,()=>{

  console.log(`Server Running On ${PORT}`)

})