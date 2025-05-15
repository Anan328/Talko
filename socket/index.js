import {Server} from 'socket.io'
const io = new Server(9000,{
    cors:{
        origin:'http://localhost:3000'
    }
})

let users = [];  // Stores active users

const addUser = (userData,socketId)=>{
     // If user is not already in the list, add them
    !users.some(user=>user.sub == userData.sub) && users.push({...userData,socketId})
}
const removeUser = (socketId) => {
    users = users.filter(user => user.socketId !== socketId);
}

io.on('connection',(socket)=>{
    console.log('user connected to socket',socket.id); 
    socket.on("addUsers",userData=>{
        console.log(userData);
        addUser(userData,socket.id)
        io.emit("getUsers",users)
    })
    socket.on('disconnect', () => {
        console.log('user disconnected',socket.id);
        removeUser(socket.id);
        io.emit('getUsers', users);
    })
    
})