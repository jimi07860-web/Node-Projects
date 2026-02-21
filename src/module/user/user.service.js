import {setuserdata, getuserdata, getuserdata_byid} from "./user.repository.js";
import Error from "../../core/middleWare/error.middleware.js";

export const setuser_service= async(data) => {
    return await setuserdata(data);
}

export const getuserdata_service= async() => 
{
 return await getuserdata();
}

export const getuserdata_byid_service= async (id) => {
    const user=  await getuserdata_byid(id);
    if(! user)
    {
        const error= new Error("user not found");
        error.statuscode= 404;
        throw error;
    }
    return user;
}