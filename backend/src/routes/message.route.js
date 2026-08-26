import Express from "express"
import messageController from "../controllers/messageController.js";

const route =Express.Router()

route.get("/allMessage",messageController.getAllMessage)
route.post("/send/:id",messageController.sendMessage)
export default  route;