const express = require('express');

const app = express();

const http = require('http');
const expressServer= http.createServer(app).listen(app)

const {Server} =require('socket.io');

const io = require(expressServer);

io.on('connection', function(socket) {
    console.log('Client connected');
    socket.on('disconnect', function(){
        console.log('Client disconnected');
    })
})

app.get('/',function (req,res){
    res.sendFile(__dirname)
})


expressServer.listen(3000,function (){
    console.log('Express server started');
})


