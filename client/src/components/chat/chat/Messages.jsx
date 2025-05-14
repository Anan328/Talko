import { Box, styled } from "@mui/material";
import Footer from "./Footer";
import React, { useContext, useState } from "react";
import { AccountContext } from "../../../context/AccountProvider";
import { newMessage } from "../../../service/api";
const Wrapper = styled(Box)`
  background-image: url(${"https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png"});
  background-size: 50%;
  height: 100vh;
`;
const Component = styled(Box)`
  height: 77vh;
  overflow-y: scroll;
`;

function Messages({ person, conversation }) {
  const [value, setValue] = useState("");
  const { account } = useContext(AccountContext);
  const sendText = async (e) => {
    const code = e.keyCode || e.which;
    // enter key
    if (code === 13 && value) {
      let message = {
        senderId: account.sub,
        receiverId: person.sub,
        conversationId: conversation._id,
        type: "text",
        text: value,
      };
      setValue("");
      console.log(message);
      await newMessage(message);
    }
  };
  return (
    <Wrapper>
      <Component></Component>
      <Footer sendText={sendText} setValue={setValue} value={value} />
    </Wrapper>
  );
}

export default Messages;
