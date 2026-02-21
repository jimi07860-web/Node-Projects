import mongoose from "mongoose";
import { INTEGER, NUMBER } from "sequelize";
const schema= new mongoose.Schema(
    {
    user_id : 
    {
    type : Number,
    required:[true, "user id must be required"],
    unique:true
    },
    user_name:
    {
        type:String,
        required:[true, "user name is required"],
        minlength:3
    },
    user_email:
    {
        type:String,
        required:[true, "email is required"],
        unique:true
    }
});

const model= mongoose.model("new_user_1", schema);
export default model;