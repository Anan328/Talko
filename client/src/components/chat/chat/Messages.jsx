import { Box, styled } from "@mui/material";
import Footer from "./Footer";
import React, { useContext, useEffect, useRef, useState } from "react";
import { AccountContext } from "../../../context/AccountProvider";
import { newMessage, getMessages } from "../../../service/api";
import Message from "./Message";

const Wrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-image: url(${"https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png"});
  background-size: 50%;
`;
const Component = styled(Box)`
  height: 77vh;
  overflow-y: scroll;
`;
const Container = styled(Box)`
  padding: 1px 20px;
`;

function Messages({ person, conversation }) {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState([]);
  const [file, setFile] = useState();
  const [image, setImage] = useState("");
  const [incomingMessage, setIncomingMessage] = useState(null);
  const { account, socket,newMessageFlag,setNewMessageFlag } = useContext(AccountContext);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.current.on("getMessage", (data) => {
      setIncomingMessage({
        ...data,
        createdAt: Date.now(),
      });
      setNewMessageFlag((prev) => !prev);
    });
  }, [socket,setNewMessageFlag]);

  useEffect(() => {
    const getMessageDetails = async () => {
      let data = await getMessages(conversation?._id);
      setMessage(data);
    };
    getMessageDetails();
  }, [conversation?._id, person._id, newMessageFlag]);
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, [message]);

  useEffect(() => {
    incomingMessage &&
      conversation?.members?.includes(incomingMessage.senderId) &&
      setMessage((prev) => [...prev, incomingMessage]);
      // console.log(Message);
      
  }, [incomingMessage, conversation]);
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
      socket.current.emit("sendMessage", message);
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
      <Component ref={messagesEndRef}>
        {message &&
          message.map((message) => (
            <Container key={message._id}>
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
