import { Box, styled } from "@mui/material";
import Footer from "./Footer";
import React, { useContext, useEffect, useState } from "react";
import { AccountContext } from "../../../context/AccountProvider";
import { newMessage, getMessages } from "../../../service/api";
import Message from "./Message";
const Wrapper = styled(Box)`
  background-image: url(${"https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png"});
  background-size: 50%;
  height: 100vh;
`;
const Component = styled(Box)`
  height: 77vh;
  overflow-y: scroll;
  scrollbar-width: none;
`;
const Container = styled(Box)`
  padding: 1px 20px;
`;

function Messages({ person, conversation }) {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState([]);
  const [file, setFile] = useState();
  const [image,setImage] = useState("");
  const [newMessageFlag, setNewMessageFlag] = useState(false);
  const { account } = useContext(AccountContext);
  useEffect(() => {
    const getMessageDetails = async () => {
      let data = await getMessages(conversation?._id);
      setMessage(data);
    };
    getMessageDetails();
  }, [conversation?._id, person._id, newMessageFlag]);
  const sendText = async (e) => {
    const code = e.keyCode || e.which;
    // enter key
    if (code === 13 && value) {
      let message = {};
      if (!file) {
        message = {
          senderId: account.sub,
          receiverId: person.sub,
          conversationId: conversation._id,
          type: "text",
          text: value,
        };
      } else {
        message = {
          senderId: account.sub,
          receiverId: person.sub,
          conversationId: conversation._id,
          type: "file",
          text: image,
        };
      }
      setValue("");
      setFile("");
      setImage("");
      setNewMessageFlag((prev) => !prev);
      // console.log(message);
      await newMessage(message);
    }
  };
  useEffect(() => {
    const getMessageDetails = async () => {
      let data = await getMessages(conversation._id);
      // console.log(data);
      setMessage(data);
      // console.log(message)
    };
    conversation._id && getMessageDetails();
  }, [person, conversation._id, newMessageFlag]);
  return (
    <Wrapper>
      <Component>
        {message &&
          message.map((message) => (
            <Container>
              {" "}
              <Message message={message} />{" "}
            </Container>
          ))}
      </Component>
      <Footer
        sendText={sendText}
        setValue={setValue}
        value={value}
        setFile={setFile}
        file={file}
        setImage={setImage}
      />
    </Wrapper>
  );
}

export default Messages;
