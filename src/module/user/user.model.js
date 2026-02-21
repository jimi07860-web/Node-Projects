import { DataTypes } from "sequelize";
import sequelize from "../../core/config/dbcon.js";

const user= sequelize.define("newuser", {
    userid:{
        type:DataTypes.INTEGER,
        unique:true,
        autoIncrement:true,
        primaryKey:true
    },
    user_name:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    user_email:{
       type:DataTypes.STRING(50),
       allowNull:true,
       unique:true
    }
}, { tableName:"newuser", timestamps : true });

export default user;