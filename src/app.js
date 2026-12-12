const express = require("express");

const app = express();

// app.get(/a/, (req, res)=> {
//     res.send({firstName: "Anudeep", lastName: "Shetty"})
// })

app.get(/.*fly$/, (req, res)=> {
    res.send({firstName: "Anudeep", lastName: "Shetty"})
})

app.get("/user/:userId/:name/:age", (req, res)=>{
    //    /user?userID=101&password=testing wil give the { userID: '101', password: 'testing' }
    console.log(req.query)

    //    & for dynamic routes like  /user/22  will give me { userId: '22' }
    //      also for /user/22/Anudeep/28 (in postman) we can give "/user/:userId/:name/:age" (in route) will give { userId: '22', name: 'Anudeep', age: '28' }
    console.log(req.params)

    res.send({firstName: "Anudeep", lastName: "Shetty"})
})


app.listen(3000,()=>{console.log("server is listening in port 3000")});