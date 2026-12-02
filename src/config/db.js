const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    console.log("Intentando conectar a MongoDB...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado correctamente");

  } catch (error) {

    console.error("ERROR CONEXION MONGO:");
    console.error(error);

  }
};

module.exports = connectDB;