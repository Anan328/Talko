import { Box, InputBase, styled } from "@mui/material";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import MicIcon from "@mui/icons-material/Mic";
import React from "react";

const Container = styled(Box)`
  height: 55px;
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
    color: #000000;
    background: #fff;
  }
`;
const Search = styled(Box)`
  border-radius: 18px;
  background-color: #ffffff;
  width: calc(94% - 100px);
`;
const Clip = styled(AttachFileOutlinedIcon)`
  transform: rotate(40deg);
  cursor: pointer;
`;

const InputField = styled(InputBase)`
  width: 100%;
  padding: 20px;
  padding-left: 25px;
  font-size: 14px;
  height: 20px;
  width: 100%;
`;
function Footer({ sendText, setValue, value }) {
  return (
    <Container>
      <EmojiEmotionsOutlinedIcon />
      <Clip />
      <Search>
        <InputField
          placeholder="Type a message"
          inputProps={{ "aria-label": "search" }}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => sendText(e)}
          value={value}
        />
      </Search>
      <MicIcon />
    </Container>
  );
}

export default Footer;
