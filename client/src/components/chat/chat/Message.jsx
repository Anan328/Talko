import { Box, styled, Typography } from "@mui/material";
import React, { useContext } from "react";
import { formatDate, downloadMedia } from "../../../utils/common-utils";
import { AccountContext } from "../../../context/AccountProvider";
import DownloadIcon from "@mui/icons-material/Download";
import { iconPDF } from "../../../constants/data.js";
import DefaultFileIcon from "../../../utils/DefaultFileIcon.png";

const MessageBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "10px",
  margin: "10px",
  wordBreak: "break-word",
  maxWidth: "80%",
  padding: "8px",
  width: "fit-content",
  borderRadius: "10px",
  flexDirection: "column",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "95%",
  },
}));

const Own = styled(MessageBox)({
  background: "#dcf8c6",
  marginLeft: "auto",
});

const Received = styled(MessageBox)({
  background: "#ffffff",
});

const Text = styled(Typography)({
  fontSize: "14px",
  padding: "0px 10px 0px 5px",
  wordBreak: "break-word",
});

const Time = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 6,
  marginTop: 8,
  justifyContent: "flex-end",
  fontSize: "12px",
  color: "#919191",
  whiteSpace: "nowrap",
  flexWrap: "wrap",
});

function Message({ message }) {
  const { account } = useContext(AccountContext);

  return account.sub === message.senderId ? (
    <Own>{message.type === "file" ? <ImageMessage message={message} /> : <TextMessage message={message} />}</Own>
  ) : (
    <Received>{message.type === "file" ? <ImageMessage message={message} /> : <TextMessage message={message} />}</Received>
  );
}

const ImageMessage = ({ message }) => {
  const fileName = message.text.split("/").pop();
  const isPdf = fileName.toLowerCase().includes(".pdf");
  const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName);

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {isPdf ? (
        <Box style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <img src={iconPDF} alt="pdfFile" style={{ width: 60 }} />
          <Typography
            style={{
              fontSize: 14,
              maxWidth: 200,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            title={fileName}
          >
            {fileName}
          </Typography>
        </Box>
      ) : isImage ? (
        <img
          src={message.text}
          alt="sentImage"
          style={{
            width: "100%",
            maxWidth: "300px",
            height: "auto",
            objectFit: "cover",
            borderRadius: 8,
            display: "block",
          }}
        />
      ) : (
        <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src={DefaultFileIcon} alt="defaultFile" style={{ width: 60 }} />
          <Typography
            style={{
              fontSize: 14,
              maxWidth: 200,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            title={fileName}
          >
            {fileName}
          </Typography>
        </Box>
      )}

      <Time>
        <DownloadIcon
          onClick={(e) => downloadMedia(e, message.text)}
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
