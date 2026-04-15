const express = require("express"); //importing express module
const app = express(); // creating an express application or creating an instance of express

// defining a route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/about", (req, res) => {
  res.send("This is about page");
});

app.listen(3000, () => {
  console.log("Server started on port 3000"); // starting the server on port 3000
});
