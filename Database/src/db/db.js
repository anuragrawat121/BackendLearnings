const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://arwt8947_db_user:ODQtYdJO0Z4fM2tD@cluster0.6zhozww.mongodb.net/",
    );
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
