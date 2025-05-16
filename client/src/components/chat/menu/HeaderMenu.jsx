import React, { useState,useContext } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { styled } from "@mui/material";
import { AccountContext } from "../../../context/AccountProvider";

const MenuOption = styled(MenuItem)`
  font-size: 14px;
  padding: 15px 60px 5px 24px;
  color: #4a4a4a;
`;
function HeaderMenu({setOpenDrawer}) {
  const [open, setOpen] = useState(null);
  const {setAccount } = useContext(AccountContext);
  const handleClose = () => {
    setOpen(null);
  };
  const handleClick = (e) => {
    setOpen(e.currentTarget);
  };
  const handleLogout = ()=>{
    sessionStorage.removeItem('loggedUser');
    setAccount(null)
  }
  return (
    <>
      <MoreVertIcon onClick={handleClick} />
      <Menu
        anchorEl={open}
        keepMounted
        open={open}
        onClose={handleClose}
        getcontentanchorel={null}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuOption onClick={()=>{handleClose(); setOpenDrawer(true);}}>Profile</MenuOption>
        <MenuOption onClick={()=>{handleClose(); setOpenDrawer(true);}}>My account</MenuOption>
        <MenuOption onClick={()=>handleLogout()}>Logout</MenuOption>
      </Menu>
    </>
  );
}

export default HeaderMenu;
