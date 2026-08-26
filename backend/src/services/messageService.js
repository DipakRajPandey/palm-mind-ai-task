import Message from "../models/Message.js"

const getAllMessage=async()=>{
    return Message.find();
}
const sendMessage=async(id,data)=>{
    const message=Message.create({sender:id,message:data})
    return message;
}

export default{getAllMessage,sendMessage}