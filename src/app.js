const express = require("express");

const app = express();

app.use("/",(req, res)=> {
    res.send("this is home page")
})

app.use("/test",(req, res)=> {
    res.send("Hellooo from server")
})

app.use("/hello", (req, res)=>{
    res.send("from hello tab guruu!!!")
})

app.listen(3000,()=>{console.log("server is listening in port 3000")});