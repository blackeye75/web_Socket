const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();

const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  socket.on('user-message',(message)=>{
    io.emit('message',message);
  })
})

app.use(express.static('public'));



app.get('/', (req, res) => {
  res.sendFile('/public/index.html');
});



server.listen(9000, () => {
  console.log('Server is running on http://localhost:9000');
})
