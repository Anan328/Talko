import { Server } from "socket.io";
const io = new Server(9000, {
  cors: {
    origin: "http://localhost:3000",
  },
});

let users = []; // Stores active users

const addUser = (userData, socketId) => {
  users = users.filter((user) => user.sub !== userData.sub); // remove existing
  users.push({ ...userData, socketId }); // add new
};

const removeUser = (socketId) => {
  users = users.filter((user) => user.socketId !== socketId);
};
const getUser = (userId) => {
  return users.find((user) => user.sub === userId);
};

io.on("connection", (socket) => {
  console.log("user connected to socket", socket.id);
  socket.on("addUsers", (userData) => {
    // console.log(userData);
    addUser(userData, socket.id);
    io.emit("getUsers", users);
  });
  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    removeUser(socket.id);
    io.emit("getUsers", users);
  });
  // send messages
  socket.on("sendMessage", (data) => {
    const user = getUser(data.receiverId);
    // console.log(user);
    if (user) {
      io.to(user.socketId).emit("getMessage", data);
      console.log(data);
      
    } else {
      console.warn("User not found for ID:", data.receiverId);
    }
  });
});
