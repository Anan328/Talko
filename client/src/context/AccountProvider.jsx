import { createContext, useState, useRef, useEffect } from "react";
import { io } from "socket.io-client";

export const AccountContext = createContext(null);

const AccountProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [person, setPerson] = useState({});
  const [activeUsers, setActiveUsers] = useState([]);
  const [newMessageFlag, setNewMessageFlag] = useState(false);
  const socket = useRef();
  useEffect(() => {
    socket.current = io("http://localhost:9000", {
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
    });

    socket.current.on("connect", () => {
      console.log("Socket connected:", socket.current.id);

      //Re-register user on the server after reconnect
      if (account) {
        socket.current.emit("addUsers", account);
      }
    });

    return () => {
      socket.current.disconnect(); // Clean up on unmount
    };
  }, [account]);

  return (
    <AccountContext.Provider
      value={{
        account,
        setAccount,
        person,
        setPerson,
        socket,
        activeUsers,
        setActiveUsers,
        newMessageFlag,
        setNewMessageFlag
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export default AccountProvider;
