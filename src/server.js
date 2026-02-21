import app from './app.js'
import sequelize from './core/config/dbcon.js';
import mongocon from "./core/config/mongocon.js";
import dotenv from "dotenv";

const server= async () => {
    const PORT= 3000 || process.env.PORT;
    await sequelize.authenticate();
    console.log("db is connected");
    //
    await sequelize.sync();
    console.log("table is created");
    //
    console.log("dotenv", dotenv.config());
    mongocon();
    app.listen(PORT, () => { console.log("server is running on: " + PORT); });

}
server();

export default server;

