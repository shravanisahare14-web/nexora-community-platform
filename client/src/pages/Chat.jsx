import {

  useEffect,
  useRef,
  useState

} from "react"

import { motion } from "framer-motion"

import {

  Send,
  Circle,
  Bot,
  Sparkles

} from "lucide-react"

import MainLayout from "../layouts/MainLayout"

import socket from "../sockets/socket"

function Chat() {

  const user = JSON.parse(
    localStorage.getItem("nexoraUser")
  )

  const [message,setMessage] = useState("")

  const [messages,setMessages] = useState([])

  const [typingUser,setTypingUser] = useState("")

  const messagesEndRef = useRef(null)

  /* AUTO SCROLL */

  useEffect(()=>{

    messagesEndRef.current?.scrollIntoView({

      behavior:"smooth"

    })

  },[messages])

  /* RECEIVE MESSAGE */

  useEffect(()=>{

    socket.on(

      "receive_message",

      (data)=>{

        setMessages((prev)=>[

          ...prev,
          data

        ])

      }

    )

    /* TYPING */

    socket.on(

      "user_typing",

      (name)=>{

        setTypingUser(name)

      }

    )

    socket.on(

      "user_stop_typing",

      ()=>{

        setTypingUser("")

      }

    )

    return ()=>{

      socket.off("receive_message")

      socket.off("user_typing")

      socket.off("user_stop_typing")

    }

  },[])

  /* SEND MESSAGE */

  const sendMessage = () => {

    if(!message.trim()) return

    const messageData = {

      sender:user?.name || "Anonymous",

      text:message

    }

    socket.emit(
      "send_message",
      messageData
    )

    socket.emit(
      "stop_typing"
    )

    setMessage("")

  }

  /* HANDLE TYPING */

  const handleTyping = (e) => {

    setMessage(e.target.value)

    if(e.target.value){

      socket.emit(
        "typing",
        user?.name
      )

    }

    else{

      socket.emit(
        "stop_typing"
      )

    }

  }

  return (

    <MainLayout>

      <div className="h-screen p-8 xl:p-10 flex gap-8 overflow-hidden">

        {/* CHAT */}

        <div className="flex-1 glass-card rounded-[40px] flex flex-col overflow-hidden">

          {/* HEADER */}

          <div className="border-b border-white/5 p-7 flex items-center justify-between">

            <div>

              <p className="text-pink-400 uppercase tracking-[5px] text-sm mb-3">

                Nexora Realtime Hub

              </p>

              <h1 className="text-4xl font-black neon-text">

                Community Chat

              </h1>

            </div>

            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-green-500/10 border border-green-500/20">

              <Circle
                size={10}
                className="fill-green-400 text-green-400"
              />

              <p className="text-green-400 font-medium">

                Live

              </p>

            </div>

          </div>

          {/* MESSAGES */}

          <div className="flex-1 overflow-y-auto p-7 space-y-6">

            {

              messages.length === 0

              &&

              <div className="glass-card rounded-[32px] p-8 text-center text-slate-400">

                No realtime conversations yet.

              </div>

            }

            {

              messages.map((msg,index)=>(

                <motion.div

                  key={index}

                  initial={{
                    opacity:0,
                    y:20
                  }}

                  animate={{
                    opacity:1,
                    y:0
                  }}

                  className={`flex ${
                    msg.sender === user?.name
                      ? "justify-end"
                      : "justify-start"
                  }`}

                >

                  <div

                    className={`max-w-[70%] rounded-[28px] p-5 ${
                      msg.sender === user?.name
                        ? "bg-gradient-to-r from-pink-500 to-cyan-500 text-white"
                        : "bg-white/5 border border-white/10"
                    }`}

                  >

                    <p className={`text-sm mb-2 ${
                      msg.sender === user?.name
                        ? "text-white/70"
                        : "text-cyan-400"
                    }`}>

                      {msg.sender}

                    </p>

                    <p className="text-lg leading-relaxed">

                      {msg.text}

                    </p>

                  </div>

                </motion.div>

              ))

            }

            {/* TYPING */}

            {

              typingUser

              &&

              <motion.div

                initial={{ opacity:0 }}
                animate={{ opacity:1 }}

                className="text-cyan-400 text-sm px-2"

              >

                {typingUser} is typing...

              </motion.div>

            }

            <div ref={messagesEndRef}></div>

          </div>

          {/* INPUT */}

          <div className="border-t border-white/5 p-6">

            <div className="flex items-center gap-5">

              <div className="flex-1 relative">

                <input

                  type="text"

                  placeholder="Enter realtime message..."

                  value={message}

                  onChange={handleTyping}

                  onKeyDown={(e)=>{

                    if(e.key === "Enter"){

                      sendMessage()

                    }

                  }}

                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-7 py-5 pr-16 text-lg outline-none focus:border-cyan-500"

                />

                <Sparkles
                  size={22}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400"
                />

              </div>

              <button

                onClick={sendMessage}

                className="neon-btn w-16 h-16 rounded-3xl flex items-center justify-center"

              >

                <Send size={24} />

              </button>

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="w-[340px] space-y-7 hidden xl:block">

          <div className="glass-card rounded-[36px] p-7">

            <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-6">

              Realtime Engine

            </p>

            <div className="flex items-center gap-4 mb-5">

              <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse"></div>

              <h2 className="text-3xl font-black">

                Socket Connected

              </h2>

            </div>

            <p className="text-slate-400 leading-relaxed">

              Live synchronization powered by Socket.IO realtime event architecture.

            </p>

          </div>

          <div className="glass-card rounded-[36px] p-7">

            <div className="flex items-center gap-4 mb-6">

              <div className="w-16 h-16 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">

                <Bot className="text-purple-400" />

              </div>

              <div>

                <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-2">

                  Nexora AI

                </p>

                <h2 className="text-2xl font-black">

                  Smart Presence

                </h2>

              </div>

            </div>

            <p className="text-slate-400 leading-relaxed text-lg">

              Realtime interaction system with live typing indicators and synchronized communication events.

            </p>

          </div>

        </div>

      </div>

    </MainLayout>

  )

}

export default Chat