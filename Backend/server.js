const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server); // Initialize socket.io
const port = process.env.PORT || 3000;

app.get('/',(req, res)=>{
    res.send('Hi')
})

app.get("/client1", (req, res) => {
    res.sendFile(__dirname + "/client.html"); // Serve the HTML file
});
app.get("/client2", (req, res) => {
    res.sendFile(__dirname + "/client2.html"); // Serve the HTML file
});

io.on('connection', (socket) => {
    console.log('New user connected');

    socket.emit('newMessage', { from: 'Pajji', text: 'Welcome!', createdAt: Date.now() });

    socket.on('NayaMessage', (sandesh) => {
        console.log('New message:', sandesh);
        io.emit('newMessage', sandesh); // Send to everyone
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

server.listen(port, () => {
    console.log(`Server is up on port ${port}`);
});