import Conversation from "../model/conversation.js";

export const newConversation = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;
    // console.log("Sender ID: ", senderId);
    // console.log("Receiver ID: ", receiverId);
    const exist = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });
    if (exist) {
      return res.status(200).json({ message: "Conversation already exists" });
    }

    const newConversation = new Conversation({
      members: [senderId, receiverId],
    });
    await newConversation.save();
    return res
      .status(200)
      .json({ message: "Conversation created successfully" });
  } catch (error) {
    console.log("Error while creating conversation", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getConversation = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;
    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });
    return res.status(200).json(conversation);
  } catch (error) {
    console.log("Error while getting conversation", error.message);
    res.status(500).json({ message: error.message });
  }
};
