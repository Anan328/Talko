import React, { useContext, useEffect, useState } from "react";
import { styled, Box, Typography } from "@mui/material";
import { AccountContext } from "../../../context/AccountProvider";
import { getConversation, setConversation } from "../../../service/api";
import { formatDate } from "../../../utils/common-utils";
const Component = styled(Box)`
  height: 45px;
  display: flex;
  padding: 13px 0;
  cursor: pointer;
`;

const Image = styled("img")({
  width: 50,
  height: 50,
  objectFit: "cover",
  borderRadius: "50%",
  padding: "0 14px",
});
const UserName = styled(Typography)`
  font-size: 16px;
  font-weight: 500;
  padding: 10px 1px;
  margin-bottom: -15px;
  color: #111b21;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
const Container = styled(Box)`
  display: flex;
`;
const TimeStamp = styled(Typography)`
  font-size: 12px;
  margin-left: auto;
  color: #00000099;
  margin-right: 20px;
`;
const Text = styled(Typography)`
  font-size: 14px;
  color: rgba(0, 0, 0, 0.6);
  margin-bottom: 20px;
`;
function Conversation({ user }) {
  const { account, setPerson, newMessageFlag } = useContext(AccountContext);
  const [message, setMessage] = useState({});
  useEffect(() => {
    const getConversationDetails = async () => {
      const data = await getConversation({
        senderId: account.sub,
        receiverId: user.sub,
      });
      console.log(account.sub, user.sub);

      setMessage({
        text: data?.message,
        timestamp: data?.updatedAt
      });
      console.log(data);
    };
    getConversationDetails();
  }, [newMessageFlag, account.sub, user.sub]);
  const getUser = async () => {
    setPerson(user);
    console.log(message);
    await setConversation({ senderId: account.sub, receiverId: user.sub });
  };
  return (
    <Component onClick={() => getUser()}>
      <Box>
        <Image src={user.picture} alt="displayPicture" />
      </Box>
      <Box style={{ width: "100%" }}>
        <Container>
          <UserName>{user.name}</UserName>
          {message?.text && (
            <TimeStamp>{formatDate(message?.timestamp)}</TimeStamp>
          )}
        </Container>
        <Box style={{ marginBottom: "200px" }}>
          <Text>
            {message?.text?.includes("localhost") ? "media" : message.text}
          </Text>
        </Box>
      </Box>
    </Component>
  );
}

export default Conversation;
