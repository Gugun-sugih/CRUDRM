import { Sequelize } from "sequelize";

const db = new Sequelize('crud_db','root','admin',{
    host:'localhost',
    port:'3307',
    dialect:'mysql'
});

console.log("DATABASE.JS LOADED");
export default db;