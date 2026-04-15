const app = require("./src/app");
const connectDB = require("./src/db/db");

// Call the connectDB function to establish database connection
connectDB();

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
