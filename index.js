const express = require('express');

const app = express();

const http = require('http');
const expressServer= http.createServer(app).listen(app)

app.get('/',function (req,res){
    res.sendFile(__dirname)
})


expressServer.listen(3000,function (){
    console.log('Express server started');
})


