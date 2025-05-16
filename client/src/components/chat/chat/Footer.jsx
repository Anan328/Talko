import { Box, InputBase, styled } from "@mui/material";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import MicIcon from "@mui/icons-material/Mic";
import React, { useEffect,useRef } from "react";
import { uploadFile } from "../../../service/api";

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
  overflow-x:hidden;
  overflow-y:auto;
  scrollbar-width:none;
  wordBreak: 'break-word';
  height: 20px;
  width: 100%;
`;
function Footer({ sendText, setValue, value, file, setFile,setImage }) {
  const fileInputRef = useRef();
  useEffect(() => {
    const getImage = async () => {
      if (file) {
        const data = new FormData();
        data.append("name",file.name);
        data.append("file",file);

        let response = await uploadFile(data);
        // console.log(response.data)
        setImage(response.data);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";  // Reset input
        }
      }
    };
    getImage();
  }, [file,setFile,setImage]);
  const onFileChange = (e) => {
    // console.log(e);
    if (e.target.files && e.target.files.length > 0) {
      setValue(e.target.files[0].name);
      setFile(e.target.files[0]);
    }
  };
  return (
    <Container>
      <EmojiEmotionsOutlinedIcon />
      <label htmlFor="FileInput">
        <Clip />
      </label>

      <input
        ref={fileInputRef}
        type="file"
        id="FileInput"
        style={{ display: "none" }}
        onChange={(e) => onFileChange(e)}
      />
      <Search>
      <InputField
  placeholder="Type a message"
  inputProps={{ "aria-label": "search" }}
  onChange={(e) => setValue(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();  // Prevent newline
      sendText(e);
    }
  }}
  value={value}
  multiline
/>

      </Search>
      <MicIcon />
    </Container>
  );
}

export default Footer;