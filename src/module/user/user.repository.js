import user from "./user.model.js";
import user_mongo from "./user.model.mongo.js";

export const setuserdata= async (data) => 
    {
   // return await user.create(data);
   console.log("data is", data);
   return await user_mongo.create(data);

    }

export const getuserdata= async () => 
    {
    //return await user.findAll();
    return await user_mongo.find();
    }

export const getuserdata_byid= async(id) => 
   {
   //return await user.findByPk(id);
   return await user_mongo.find({user_id:id})

   }