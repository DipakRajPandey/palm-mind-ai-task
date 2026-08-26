import mongoose from "mongoose"
import { ADMIN_ROLE, USER_ROLE } from "../constants/roles.js"

const userSchema =mongoose.Schema({
    name:{type:String,
        required:[true,"Name of user is required"],
        minLength:3,
        maxLength:50
    },
    email:{
        type:String,
        required:[true,"Email is required "],
    unique: true,
    }
    ,
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength: [8, "Length  of password  is grater then 8 "],
     
   
    },
    roles:{
        type:[String],
        enum:[USER_ROLE,ADMIN_ROLE],
        default:[USER_ROLE]
    },
   createdAt:{type:Date,
    default:Date.now()
   }
})

export default mongoose.model("User",userSchema)