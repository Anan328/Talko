import { Box, Typography, styled } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import React, { useContext } from "react";
import { emptyProfilePicture } from "../../../constants/data";
import { AccountContext } from "../../../context/AccountProvider";
const Header = styled(Box)`
  background: #ededed;
  height: 44px;
  display: flex;
  align-items: center;
  padding: 8px 16px;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.14);
`;
const Image = styled("img")({
  width: 40,
  height: 40,
  objectFit: "cover",
  borderRadius: "50%",
  padding: "0 14px",
});
const Name = styled(Typography)`
  margin-top: 5px;
  font-size: 14px;
  margin-left: 12px !important;
  line-height: 22px;
  margin-bottom: 2px;
`;
const Status = styled(Typography)`
  font-size: 12px;
  font-weight: 550;
  color: rgb(0, 0, 0, 0.6);
  margin-left: 12px !important;
  line-height: 22px;
  margin-bottom: 2px;
`;
const RightContainer = styled(Box)`
  margin-left: auto;
  & > svg {
    padding: 8px;
    font-size: 24px;
    margin-left: 20px;
    border-radius: 50%;
    color: #000000;
    cursor: pointer;
  }
`;
function ChatHeader({ person }) {
  const { activeUsers } = useContext(AccountContext);
  return (
    <Header>
      <Image src={person.picture || emptyProfilePicture} alt="display" />
      <Box>
        <Name>{person.name}</Name>
        <Status
          style={{
            color: activeUsers?.find((user) => user.sub === person.sub)
              ? "green"
              : "grey",
          }}
        >
          {activeUsers?.find((user) => user.sub === person.sub)
            ? "Online"
            : "Offline"}
        </Status>
      </Box>
      <RightContainer>
        <SearchIcon />
        <MoreVertIcon />
      </RightContainer>
    </Header>
  );
}

export default ChatHeader;
