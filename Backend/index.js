// import http from "http"

// const myServer = http.createServer((req,res)=>{
// res.statusCode = 200
// res.end("req is going on")
// })

// myServer.listen(3000, ()=>{
//     console.log("server is on");
    
// })

// postman

// cryptography

// http methods
// express
// restful apis (normal apis)


// // import crypto from 'crypto'

// // // hexadecimal - 0-9 a-f
// // const hashedPassword = crypto.createHash("sha256").update("itsmypassword").digest("hex")
// // // algorithm

// // console.log(hashedPassword);

// import express from "express"
// import dotenv from "dotenv"
// // configure

// dotenv.config()

// const app = express()
// app.use(express.json())

// let user = []

// app.get("/" ,(req,res)=>{
//     res.send("welcome from server")
// })

// app.get("/about", (req,res)=>{
//     res.send("this is about page")
// })

// app.listen(process.env.PORT, ()=>{
//     console.log(`server started at ${process.env.PORT}`)
// })

// app.post("/addUser", (req, res)=>{
//     // frontend - req object
//     let {firstName, lastName, userName, password} = req.body

//     user.push({
//         firstName, lastName, password, userName
//     })
//     // Socket

//     // res.send(user)

//     res.json({
//         message: "new user added",
//         usersList: user
//     })
// })

// app.get("/user/:userName", (req,res)=>{
//     const {userName} = req.params
    
//     const userss = user.filter((userrr)=>{
//         return userrr.userName === userName
//     })
//     if(userss){
//        return res.send(userss)
//     }
//     res.send("user not found")
//     console.log(userss)

//     res.send()
// })

// // patch existing

// app.patch("/updateUser/:userName", (req, res)=>{
//     const {userName} = req.params
//     const {password} = req.body

//     const userrs = user.find((userr)=> userr.userName === userName)

//     if(!userrs){
//         return res.send("user doesnt exist")
//     }
//     user.password = password

//     res.json({
//         message: "password updated",
//         newPassword: password
//     })
// })

// // delete

// // Also a hanging request

// app.delete("/deleteUser/:userName", (req,res)=>{
//     // method

//     const {userName} = req.params
//     console.log(userName)

//     const filteredUser = user.filter((user)=> user.userName !== userName)
//     user = filteredUser

//     res.json({
//         message: `user deleted ${userName}`,
//         user: filteredUser
//     })
// })

// CONNECTING BACKEND WITH FRONTEND

import express from "express"
import dotenv from "dotenv"
import userRouter from "./routers/UserRouter"

dotenv.config()

const app = express()

app.use(express.json())
// middleware, routes
app.use("/user", userRouter)

app.listen(process.env.PORT, ()=>{
    console.log("server started");
    
})