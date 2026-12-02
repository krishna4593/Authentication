import mongoose from "mongoose"
import  config  from "./config.js"

export const connectDb = async () => {
    try{
          await mongoose.connect(config.MONGO_URI)
          console.log("Database connected successfully")
    }catch(err){
        console.log("error while connecting db",err)
    }
}