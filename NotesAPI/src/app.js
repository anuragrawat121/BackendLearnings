const express = require("express");
const app = express();
app.use(express.json());

const notes = [];

//sending notes data to the server
app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.status(201).send("Note added successfully");
});

//getting notes data from the server
app.get("/notes", (req, res) => {
  res.status(200).send({ notes: notes });
});

//deleting notes data from the server
app.delete("/notes/:id", (req, res) => {
  const id = req.params.id;
  notes.splice(id, 1);
  res.status(200).send("Note deleted successfully");
});

app.patch("/notes/:id", (req, res) => {
  const id = req.params.id;
  notes[id].title = req.body.title;
  notes[id].description = req.body.description;
  res.status(200).send("Note updated successfully");
});

module.exports = app;
