import React, { useEffect, useRef, useState } from "react";
import ChatBubble from "../components/ChatBubble";
import { connectionIo } from "../services/socket";
import { jwtDecode } from "jwt-decode";
import { sendMessage } from "../services/api";
import { toast } from "react-toastify";


export default function Chat() {
const socket=useRef()
const jwt=localStorage.getItem("token")
const decoder=jwtDecode(jwt)
const username=decoder.name
const userId = decoder?.id || decoder?._id;

 const [message, setMessage] = useState("");
 const [messagesList, setMessagesList] = useState([])

  const handleChange = (e) => {
    setMessage(e.target.value);

  };


useEffect(()=>{
socket.current=connectionIo()


// socket.current.on('connection',()=>{
   
// })
 socket.current.emit("joinGroup",(username))


 socket.current.on("receiveMessage", (newMessage) => {
      setMessagesList((prev) => [...prev, newMessage]);
    });
},[])
const handleSubmit=(e)=>{
    e.preventDefault();
     setMessage("");
const newMsgData = {
      id:crypto.randomUUID(),
      sender:userId ,
      content: message,
      name:username
}
    
    sendMessage(newMsgData).then((response)=>{
        toast.success("sent")
        
    }).catch((error)=>{
       
               toast.error(error);
    })
    
    socket.current.emit("sendMessage", newMsgData);

 
    setMessagesList((prev) => [...prev, newMsgData]);

   
   
    console.log(message)
}
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="mx-auto flex h-screen w-full max-w-4xl flex-col bg-white shadow-xl dark:bg-gray-900 dark:text-white">
        <header className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              Chat
            </h1>
            <p className="text-sm text-green-500">● Online</p>
          </div>
        </header>

        <section className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
        {messagesList.length === 1? (
            <p className="text-center text-sm text-gray-400 mt-10">
              No messages yet. Send one below!
            </p>
          ) : (
            messagesList.map((msg,index) => (
              <ChatBubble 
                key={index} 
                name={msg.name} 
                content={msg.content} 
                timestamp={msg.timestamp}
              />
            ))
          )}
          
        </section>

        <section className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <form className="flex items-center gap-3"  onSubmit={handleSubmit}>
            <input
            value={message}
            onChange={handleChange}
              type="text"
              placeholder="Enter your message..."
              className="flex-1 rounded-full border border-gray-300 bg-gray-50 px-5 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            />

            <button
              type="submit"
              className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 active:scale-95"
            >
              Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
