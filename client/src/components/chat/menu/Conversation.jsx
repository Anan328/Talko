import React from 'react'
import { styled, Box, Typography } from "@mui/material";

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
  return (
    <Component>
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