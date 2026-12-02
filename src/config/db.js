const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    console.log("Conectando...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });

    console.log("MongoDB conectado");

  } catch (error) {

    console.error("ERROR MONGODB:");
    console.error(error.message);

  }
};

module.exports = connectDB;