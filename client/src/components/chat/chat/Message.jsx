import { Box, styled, Typography } from "@mui/material";
import React, { useContext } from "react";
import { formatDate,downloadMedia } from "../../../utils/common-utils";
import { AccountContext } from "../../../context/AccountProvider";
import DownloadIcon from "@mui/icons-material/Download";
import { iconPDF } from "../../../constants/data.js";

const Own = styled(Box)`
  display: flex;
  gap: 10px;
  margin: 10px;
  background: #dcf8c6;
  word-break: break-word;
  max-width: 60%;
  margin-left: auto;
  padding: 5px;
  width: fit-content;
  border-radius: 10px;
`;
const Received = styled(Box)`
  display: flex;
  gap: 10px;
  margin: 10px;
  background: #ffffff;
  word-break: break-word;
  max-width: 60%;
  padding: 5px;
  width: fit-content;
  border-radius: 10px;
`;
const Text = styled(Typography)`
  font-size: 14px;
  padding: 0px 25px 0px 5px;
`;
const Time = styled(Typography)`
  font-size: 10px;
  color: #919191;
  word-break: keep-all;
  margin-top: auto;
  white-space: nowrap;
`;
function Message({ message }) {
  const { account } = useContext(AccountContext);
  // console.log(account);

  return (
    <>
      {account.sub === message.senderId ? (
        <Own>
          {message.type === "file" ? (
            <ImageMessage message={message} />
          ) : (
            <TextMessage message={message} />
          )}
        </Own>
      ) : (
        <Received>
          {message.type === "file" ? (
            <ImageMessage message={message} />
          ) : (
            <TextMessage message={message} />
          )}
        </Received>
      )}
    </>
  );
}

const ImageMessage = ({ message }) => {
  return (
    <Box style={{ position: "relative", display: "inline-block" }}>
      {message?.text?.includes(".pdf") ? (
        <Box style={{ disaply: "flex" }}>
          {" "}
          <img src={iconPDF} alt="pdfFile" style={{ width: 80 }} />
          <Typography style={{ fontSize: 14 }}>
            {message.text.split("/").pop()}
          </Typography>
        </Box>
      ) : (
        <img
          src={message.text}
          alt="sentImage"
          style={{
            width: 300,
            height: "auto",
            objectFit: "cover",
            borderRadius: 8,
            display: "block",
          }}
        />
      )}

      <Time
        style={{
          position: "absolute",
          bottom: 8,
          right: 8,
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(255, 255, 255, 0.8)",
          padding: "4px 8px",
          borderRadius: 6,
          color: "#000",
          fontSize: "12px",
        }}
      >
        <DownloadIcon
          onClick={(e)=>{downloadMedia(e,message.text)}}
          style={{
            padding: 6,
            border: "1px solid #1976d2",
            borderRadius: "50%",
            color: "#fff",
            backgroundColor: "#1976d2",
            fontSize: 20,
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(25, 118, 210, 0.4)",
          }}
        />
        {formatDate(message.createdAt)}
      </Time>
    </Box>
  );
};

const TextMessage = ({ message }) => {
  return (
    <>
      <Text>{message.text}</Text>
      <Time>{formatDate(message.createdAt)}</Time>
    </>
  );
};
export default Message;
