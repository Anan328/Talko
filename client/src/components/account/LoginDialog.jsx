import { Box, Dialog, List, ListItem, Typography, styled } from "@mui/material";
import React, { useContext } from "react";
import { qrCodeImage } from "../../constants/data";
import { GoogleLogin } from "@react-oauth/google";
import {jwtDecode} from "jwt-decode";
import { AccountContext } from "../../context/AccountProvider";
import { addUser } from "../../service/api";

const Component = styled(Box)`
  display: flex;
  flex-wrap: wrap;        
  justify-content: center;  
  gap: 20px;
  padding: 20px;

  @media (max-width: 600px) {
    flex-direction: column;
    padding: 10px;
  }
`;

const Container = styled(Box)`
  padding: 56px 0 56px 56px;

  @media (max-width: 900px) {
    padding: 30px 20px;
  }
  @media (max-width: 600px) {
    padding: 20px 10px;
    text-align: center;
  }
`;

const QRCode = styled("img")(({ theme }) => ({
  margin: "50px 0 0 50px",
  width: 264,
  height: 264,
  padding: 10,
  backgroundColor: "#fff",
  borderRadius: 1,
  [theme.breakpoints.down("sm")]: {
    margin: "20px auto 0",
    width: 200,
    height: 200,
    display: "block",
  },
}));

const Title = styled(Typography)`
  font-size: 26px;
  color: #525252;
  font-weight: 300;
  font-family: inherit;
  margin-bottom: 25px;

  @media (max-width: 600px) {
    font-size: 20px;
  }
`;

const StyledList = styled(List)`
  & > li {
    padding: 0;
    font-size: 18px;
    margin-top: 15px;
    line-height: 28px;
    color: #4a4a4a;

    @media (max-width: 600px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
`;

const dialogStyle = {
  height: "auto",
  maxHeight: "90vh",
  marginTop: "5vh",
  width: "60%",
  maxWidth: 500,
  boxShadow: "none",
  overflow: "auto",
  borderRadius: 1,
  padding: 0,
  "@media (max-width:600px)": {
    width: "90%",
    marginTop: "3vh",
  },
};

function LoginDialog() {
  const { setAccount } = useContext(AccountContext);

  const onLoginSuccess = async (res) => {
    const decoded = jwtDecode(res.credential);
    setAccount(decoded);
    sessionStorage.setItem("loggedUser", JSON.stringify(decoded));
    await addUser(decoded);
  };

  const onLoginError = (err) => {
    console.log("Login Failed", err);
  };

  return (
    <Dialog open={true} PaperProps={{ sx: dialogStyle }} hideBackdrop={true}>
      <Component>
        <Container>
          <Title>To use Talko on your computer:</Title>
          <StyledList>
            <ListItem>1. Click the "Sign in with Google" button</ListItem>
            <ListItem>2. Choose your Google account</ListItem>
            <ListItem>3. Start chatting instantly with people</ListItem>
          </StyledList>
        </Container>
        <Box sx={{ position: "relative", margin: { xs: "20px auto 0", sm: 0 } }}>
          <QRCode src={qrCodeImage} alt="qr code" />
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "55%",
              transform: "translate(-50%, -50%)",
              "@media (max-width:600px)": {
                position: "static",
                transform: "none",
                marginTop: 2,
                textAlign: "center",
              },
            }}
          >
            <GoogleLogin onSuccess={onLoginSuccess} onError={onLoginError} />
          </Box>
        </Box>
      </Component>
    </Dialog>
  );
}

export default LoginDialog;
