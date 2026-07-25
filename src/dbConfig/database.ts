import mongoose, { mongo } from "mongoose"
import dotenv from "dotenv";

dotenv.config();




export async function connect(){
     try {
        const uri = process.env.MONGO_URI;

        if (!uri) {
            throw new Error("MONGO_URI is not defined");
          }

        await mongoose.connect(uri)

        const connection = mongoose.connection;

        connection.on('connected',()=>{
             console.log("mongodb connected")
        })
       

        connection.on('error',(error)=>{
            console.log("Failed to connect DB"+error);
            process.exit()
        })

        
     } catch (error) {
        console.log("some went wrong while connecting to DB")
        console.log("error: ",error)
     }
}