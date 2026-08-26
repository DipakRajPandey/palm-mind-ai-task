import mongoose, { Schema }  from "mongoose";

const messageSchema=mongoose.Schema({
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minLength:1,
      maxlength: 1000,
    },

})
{ timestamps: true}

export default mongoose.model("Message",messageSchema)