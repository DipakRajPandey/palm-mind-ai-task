import messageService from "../services/messageService.js";

const getAllMessage=async(req,res)=>{
try {
    const messages = await messageService.getAllMessage();
    
        res.status(200).json(messages.length);
} catch (error) {
      res.status(400).json({ message: error.message });
}
}

const sendMessage=async(req,res)=>{
    console.log(req.body)
    try {
    const messages = await messageService.sendMessage(req.params.id,req.body.message);
    
        res.status(200).json(messages);
} catch (error) {
      res.status(400).json({ message: error.message });
}

const seeMessage=async(req,res)=>{
try {
    const messages = await messageService.getAllMessage();
    
        res.status(200).json(messages);
} catch (error) {
      res.status(400).json({ message: error.message });
}
}

}
export default {getAllMessage,sendMessage}