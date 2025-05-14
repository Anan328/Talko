import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    conversationId:{
        type:String,
        required:true
    },
    senderId:{
        type:String,
        required:true
    },
    receiverId:{
        type:String,
        required:true
    },
    type:{
        type:String
    },
    text:{
        type:String
    }
},{timestamps:true});

const Message = mongoose.model("Message", messageSchema);
export default Message;