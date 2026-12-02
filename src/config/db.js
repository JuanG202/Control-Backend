const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    console.log("URI EXISTS:", !!process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Mongo conectado");

  } catch (error) {

    console.error("❌ ERROR CONEXION");
    console.error(error.name);
    console.error(error.message);

  }
};

module.exports = connectDB;