import express from 'express';
import userrouter from './module/user/user.routes.js';
import { json } from 'sequelize';


const app= express();
app.use(express.json());
app.use("/userinfo", userrouter);

export default app;