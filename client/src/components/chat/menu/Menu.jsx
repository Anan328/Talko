import React, { useState } from "react";
import Header from "./Header";
import { Box } from "@mui/material";
import Search from "./Search";
import Conversations from "./Conversations";

function Menu() {
  const [searchText, setSearchText] = useState('');
  return (
    <Box>
      <Header />
      <Search  setSearchText={setSearchText}/>
      <Conversations searchText={searchText} />
    </Box>
  );
}

export default Menu;
