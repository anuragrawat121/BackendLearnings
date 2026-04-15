const express = require("express");
const Note = require("./models/note.model");

const app = express();

app.use(express.json());

// Create a note
app.post("/notes", async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    await newNote.save();
    res.status(201).json(newNote);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to create note", details: error.message });
  }
});

// Get all notes
app.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to fetch notes", details: error.message });
  }
});

app.patch("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true },
    );
    res.status(200).json(updatedNote);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to update note", details: error.message });
  }
});

app.delete("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);
    res.status(200).json(deletedNote);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to delete note", details: error.message });
  }
});

module.exports = app;
