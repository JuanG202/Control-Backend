const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    console.log("URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado");

  } catch (error) {

    console.error("ERROR MONGO:");
    console.error(error);

  }
};

module.exports = connectDB;