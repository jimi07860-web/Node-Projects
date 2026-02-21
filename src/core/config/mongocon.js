import mongoose from "mongoose";
const mongocon= async () => {
    try{
        console.log("envurl", process.env.URL);
    await mongoose.connect(process.env.URL);
    console.log("mongo db is connectd");
    }
    catch(e)
    {
        console.log(e);
    }
}
export default mongocon;