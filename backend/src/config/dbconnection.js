import mongoose from "mongoose"
import config from "../config/config.js"


const databaseConnection=async()=>{
try {
    mongoose.connect(config.dbUrl)
console.log("Database connected successfully")
    
} catch (error) {
    console.log(error)
}
}

export default  databaseConnection