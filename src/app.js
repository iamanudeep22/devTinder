const express = require("express");

const app = express();

app.get("/user", (req, res)=> {
    res.send({firstName: "Anudeep", lastName: "Shetty"})
})

app.post("/user", (req, res)=> {
    res.send({firstName: "Anudeep", lastName: "Shetty"})
})

app.put("/user", (req, res)=> {
    res.send("Updated successfully...!")
})

app.patch("/user", (req, res)=>{
    res.send("Updated successfully!!!")
})

app.delete("/user", (req, res)=> {
    res.send("Deleted successfully!!!")
})

app.use("/test",(req, res)=> {
    res.send("Hellooo from server")
})


app.listen(3000,()=>{console.log("server is listening in port 3000")});