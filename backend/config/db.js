import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect("mongodb+srv://raja20kumar20daku2000_db_user:qPA4Bw2hcWCnHxZq@cluster0.j6kwpmt.mongodb.net/smart tiffi").then(()=>console.log("DB Connected"));
}