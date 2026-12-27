const express = require("express");
const connectDB = require("./config/database")
const app = express();
const User = require('./models/user')

app.use(express.json());

app.post("/signup", async (req, res) => {
    const user = new User(req.body);

    try {
        await user.save();
        res.send("User added successfully!!")
    } catch(error){
        res.status(400).send("Error saving the user!!")
    }
    
})


connectDB().then(() => {
    console.log("Database connection successfull");
    app.listen(3000,()=>{console.log("server is listening in port 3000")});
}).catch((error) => {
    console.log("Database cannot be established!!", error);
})