import Message from "../model/message.js";
import Conversation from "../model/conversation.js";

export const newMessage = async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    // console.log("newMessage", req.body);

    newMessage.save();
    await Conversation.findByIdAndUpdate(req.body.conversationId, {
      message: req.body.text,
    }); // to display latest message in conversations
    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    console.log("Error while sending message", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req,res) =>{
  try{
    const messages = await Message.find({conversationId:req.params.id});
    res.status(200).json(messages);
  }catch (error) {
    console.log("Error while fetching messages", error.message);
    res.status(500).json({ message: error.message });
  }
}