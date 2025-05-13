import { Box, InputBase, styled } from "@mui/material";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import MicIcon from '@mui/icons-material/Mic';
import React from "react";

const Container = styled(Box)`
    height:55px;
    background: #ededed;
    display: flex;
    gap: 10px;
    width: 100%;
    align-items: center;
    padding: 0px 15px;
    & > div {
        border-radius: 18px;
        padding: 5px;
        margin: 5px;
        color: #919191;
        background: #fff;
    }
`
const Search = styled(InputBase)`
    width: calc(94% - 100px);
    padding: 0px 20px;
    font-size: 14px;
    background: #ffffff;
    height: 30px;
    background: #fff;
    border-radius: 18px;
    padding: 5px;
    margin: 5px;
    color: #000000;

`
const Clip = styled(AttachFileOutlinedIcon)`
  transform: rotate(40deg);
  cursor: pointer;
`;

const InputField = styled(InputBase)`
    width:100%;
    padding: 20px;
    height: 20px;
    padding-left: 25px;
    font-size: 14px;
 `   
function Footer() {
  return (
    <Container>
      <EmojiEmotionsOutlinedIcon />
      <Clip />
      <Search ><InputField placeholder="Type a message"/></Search>
      <MicIcon />
    </Container>
  );
}

export default Footer;
