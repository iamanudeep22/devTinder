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
        res.status(400).send("Error saving the user!!" + error.message);
    }
    
})

app.get("/user", async (req, res) => {
    try{
        const user = await User.find({emailId : req.body.emailId});
        if(user.length === 0){
            res.status(404).send("User not found!!");
        } else {
            res.send(user);
        }
    }catch (err){
        res.status(400).send("Something went wrong", err);
    }

})

app.get("/userOne", async (req, res) => {
    try {
        const userOne = await User.findOne({emailId : req.body.emailId});
        if(!userOne) {
            res.status(404).send("User not found!!");
        } else {
            res.send(userOne);
        }
    } catch (err) {
        res.status(400).send("Something went wrong", err);
    }
})

app.get("/userbyId", async (req, res) => {
    try {
        const userbyId = await User.findById({_id: req.body._id});
        if (!userbyId){
            res.status(404).send("User not found!!");
        } else {
            res.send(userbyId);
        }
    } catch (err) {
        res.status(400).send("Something went wrong", err);
    }
})

app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({});
        res.send(users)
    } catch (err) {
        res.status(400).send("Something went wrong", err);
    }
})

app.delete("/user", async (req, res) => {
    const userId = req.body.userId;
    const user = await User.findByIdAndDelete(userId);
    // or
    //const user = await User.findByIdAndDelete({_id : userId})

    try {
        if(!user) {
            res.status(404).send("User not found!!");
        } else {
            res.send("User deleted successfully");
        }
    } catch (err) {
        res.status(400).send("Something went wrong", err);
    }
})

app.patch("/user/:userId", async (req, res) => {
    try {
        const ALLOWEDUPDATE = ["password", "gender", "skills", "age", "photoUrl"]
        const isUpdateAllowed = Object.keys(req.body).every((k)=> ALLOWEDUPDATE.includes(k));

        if(!isUpdateAllowed){
            throw new Error("Update not allowed!!");
        }

        if(req.body?.skills?.length > 10){
            throw new Error("Skills cannot be more than 10!")
        }

        const userId = req.params?.userId;
        const user = await User.findByIdAndUpdate({_id: userId}, req.body, {runValidators: true});
        //  or
        //  const user = await User.findByIdAndUpdate(userId, req.body);
        res.send("Updated successfully");
    } catch (err) {
        res.status(400).send("Update failed:" + err.message);
    }
})


connectDB().then(() => {
    console.log("Database connection successfull");
    app.listen(3000,()=>{console.log("server is listening in port 3000")});
}).catch((error) => {
    console.log("Database cannot be established!!", error);
})