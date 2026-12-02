require("dotenv").config();

console.log("MONGO_URI:", process.env.MONGO_URI ? "OK" : "NO EXISTE");

const app = require("./src/app");
const connectDB = require("./src/config/db");

connectDB();

module.exports = app;