const { Sequelize } = require("sequelize");
require("dotenv").config();

const db = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: true,
});
module.exports = db;