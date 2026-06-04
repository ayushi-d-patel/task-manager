import express from "express"
import dotenv from "dotenv"
dotenv.config({quiet:true})
import mongoConnection from "./model/connection.js"

const PORT=process.env.PORT
const app=express()

mongoConnection()

app.listen(PORT,()=>{
    console.log(`Listening to the ${PORT}`)
})