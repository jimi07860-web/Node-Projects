import { setuser_service, getuserdata_service, getuserdata_byid_service } from "./user.service.js";

export const setdata= async(req, res, next) => 
{
    try{
        console.log(req.body);
        const data= await setuser_service(req.body);
        res.status(500).json({"message" : "user created successfully", "data" : data})
    }
    catch(e)
    {
        //res.status(404).json({"message" : "user not created"})
        next(e);
    }

}

export const getdata= async (req, res, next) =>
 {
    try
    {
    const data= await getuserdata_service();
    res.status(500).json({"data" : data});
    }
    catch(e)
    {
        //res.status(404).json({"message" : "not found"});
        next(e);
    }
 }

 export const getdatabyid= async (req, res, next) => {
    try{
        const data= await getuserdata_byid_service();
        res.status(500).json();
    }
    catch(e)
    {
       // res.status(404).json({"message" : "data not found"})
        next(e);
    }
 }