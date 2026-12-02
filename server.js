require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

console.log("Servidor iniciado sin Mongo");

module.exports = app;