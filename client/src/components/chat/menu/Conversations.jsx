import React, { useEffect, useState, useContext } from "react";
import { getUsers } from "../../../service/api";
import { Box, Divider, styled } from "@mui/material";
import Conversation from "./Conversation";
import { AccountContext } from "../../../context/AccountProvider";

const Component = styled(Box)`
  height: 81vh;
  overflow: overlay;
`;

const StyledDivider = styled(Divider)`
  margin: 0 0 0 70px;
  background-color: #e9edef;
  opacity: 0.6;
`;

function Conversations({ searchText }) {
  const { account } = useContext(AccountContext);
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getUsers();
        setUsers(response);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setUsers([]);
      }
    };
    fetchData();
  }, []);

  const filteredUsers = (users || []).filter((user) => {
    return user?.name?.toLowerCase().includes(searchText.toLowerCase());
  });
  // console.log(filteredUsers);
  return (
    <Component>
      {filteredUsers &&
        filteredUsers.map(
          (user) =>
            user.sub !== account.sub && (
              <React.Fragment key={user._id}>
                <StyledDivider />
                <Conversation user={user} />
              </React.Fragment>
            )
        )}
    </Component>
  );
}

export default Conversations;
