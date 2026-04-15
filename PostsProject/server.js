const connectDB = require("./src/db/db");

const app = require("./src/app");

connectDB()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed", err);
  });
