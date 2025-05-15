import { Box } from "@mui/material";
import React, { useContext, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import Messages from "./Messages";
import { AccountContext } from "../../../context/AccountProvider";
import { getConversation } from "../../../service/api";

function ChatBox() {
  const { person, account } = useContext(AccountContext);
  const [conversation, setConversation] = React.useState({});
  useEffect(() => {
    const getConversationDetails = async () => {
      let data = await getConversation({
        senderId: account.sub,
        receiverId: person.sub,
      });
      // console.log(data);
      setConversation(data);
    };
    getConversationDetails();
  }, [person.sub, account.sub]);
  return (
    <Box style={{display:'flex', flexDirection:'column', height: "75%" }}>
      <ChatHeader style={{flex:1}} person={person} />
      <Messages person={person} conversation={conversation} />
    </Box>
  );
}

export default ChatBox;
