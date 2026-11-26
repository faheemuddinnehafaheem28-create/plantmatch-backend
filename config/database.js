import mongoose from "mongoose";;

const connectDB = async()=>{
    try{
         await mongoose.connect(process.env.MONGO_URL ||"mongodb://localhost:27017/PlantUI");
         console.log("Database connected successfully");
    }catch(err){
        console.log(err.message);
        process.exit(1);
    }
};
export default connectDB;