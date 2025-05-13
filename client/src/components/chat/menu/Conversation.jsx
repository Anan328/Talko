import React, { useContext } from 'react'
import { styled, Box, Typography } from "@mui/material";
import { AccountContext } from '../../../context/AccountProvider';
import { setConversation } from '../../../service/api';
const Component = styled(Box)`
    height: 45px;
    display: flex;
    padding: 13px 0;
    cursor: pointer;
`;
    
const Image = styled('img') ({
    width: 50,
    height: 50,
    objectFit: 'cover',
    borderRadius: '50%',
    padding: '0 14px'
});
const UserName = styled(Typography)`
  font-size: 16px;
  font-weight: 500;
  padding: 10px 1px;
  color: #111b21;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

function Conversation({user}) {
  const {account,setPerson} = useContext(AccountContext);
  const getUser = async () =>{
    setPerson(user);
    await setConversation({senderId: account.sub, receiverId: user.sub});
  }
  return (
    <Component onClick={() => getUser()}>
        <Box><Image src={user.picture} alt='displayPicture'/></Box>
        <Box>
            <Box>
                <UserName>{user.name}</UserName>
            </Box>
        </Box>
    </Component>
  )
}

export default Conversation