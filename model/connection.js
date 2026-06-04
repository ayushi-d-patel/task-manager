import mongoose from "mongoose";
import 'dotenv/config'


const mongoConnection=()=>{
    try {
        mongoose.connect(process.env.MONGO_DB_URL)
        .then(()=>{
            console.log("Connected to database")
        }).catch((err)=>{
            console.log("Mongo DB connection error",err)
        })
    } catch (error) {
        console.log("Mongo DB connection error")
    }
}

export default mongoConnection