import React, { useContext, useState } from "react";
import { AccountContext } from "../../../context/AccountProvider";
import { Box, styled } from "@mui/material";
import ChatSharpIcon from "@mui/icons-material/ChatSharp";
import DonutLargeSharpIcon from "@mui/icons-material/DonutLargeSharp";
import HeaderMenu from "./HeaderMenu";
import InfoDrawer from "../../Drawer/InfoDrawer";

const Component = styled(Box)`
  display: flex;
  align-items: center;
  height: 44px;
  background: #ededed;
  padding: 8px 16px;
`;

const Wrapper = styled(Box)`
  margin-left: auto;
  & > * {
    margin-left: 20px;
    padding: 8px;
    color: #000;
    font-size: 22px;
    cursor: pointer;
  }
  & > *:hover {
    background-color: #f2f2f2;
  }
  & > first-child {
    margin-right: 8px;
    margin-top: 2px;
  }
`;

const Image = styled("img")({
  width: 40,
  height: 40,
  borderRadius: "50%",
 "&:hover": {
    cursor: "pointer",
  },
});

function Header() {
  const { account } = useContext(AccountContext);
  const [openDrawer, setOpenDrawer] = useState(false);
  const toggleDrawer = () => {
    setOpenDrawer(true);
  };
  return (
    <>
      <Component>
        {" "}
        <Image src={account.picture} alt="Profile" crossOrigin="anonymous" onClick={()=>toggleDrawer()}/>
        <Wrapper>
          <DonutLargeSharpIcon />
          <ChatSharpIcon />
          <HeaderMenu setOpenDrawer={setOpenDrawer}/>
        </Wrapper>
      </Component>
      <InfoDrawer open={openDrawer} setOpen = {setOpenDrawer} />
    </>
  );
}

export default Header;
