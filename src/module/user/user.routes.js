import {getdata, setdata, getdatabyid } from "./user.controller.js";
import validate_middleware from "../../core/middleWare/validate.middleware.js";
import { user_vschema } from "./user.validation.js";
import express from 'express'

const userrouter= express.Router();

userrouter.get("/getdata", getdata);
userrouter.get("/getdata/:id", getdatabyid);
userrouter.post("/setdata",validate_middleware(user_vschema), setdata)

export default userrouter;


