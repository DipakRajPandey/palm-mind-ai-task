import Express from "express"
import config from "../src/config/config.js"
const app=Express();



 app.get("/",(req,res)=>{
    res.send("Hello user")

 })


app.listen(config.port,()=>{
    console.log(`Server started at port ${config.port} `)
})