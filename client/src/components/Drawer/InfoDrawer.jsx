import { Box, Drawer, Typography, styled } from "@mui/material";
import React from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Profile from "./Profile";

const Header = styled(Box)`
  display: flex;
  height: 100px;
  color: #fff;
  gap: 10px;
  background: #008069;
  padding: 8px 16px;

  & > svg,
  & > p {
    margin-top: auto;
    padding: 15px;
    font-weight: 550;
  }
  & > svg {
    cursor: pointer;
  }
`;

const Component = styled(Box)`
  height: 85%;
  background: #ededed;
`;

const drawerStyle = {
  left: 20,
  top: 17,
  height: "97%",
  width: "30%",
  boxShadow: "none",
  overflow: "hidden",
};
const Text = styled(Typography)`
  font-size: 18px;
`;
function InfoDrawer({ open, setOpen }) {
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Drawer
      open={open}
      onClose={handleClose}
      PaperProps={{ sx: drawerStyle }}
      style={{ zIndex: 1500 }}
    >
      <Header>
        {" "}
        <ArrowBackIcon onClick={() => setOpen(false)} /> <Text>Profile</Text>{" "}
      </Header>
      <Component>
        <Profile />{" "}
      </Component>
    </Drawer>
  );
}

export default InfoDrawer;
