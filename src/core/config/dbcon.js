import { Sequelize } from "sequelize";

const sequelize= new Sequelize("testdb", "root", "qwerty", {host:"localhost", dialect:"mysql", logging: false});

export default sequelize;