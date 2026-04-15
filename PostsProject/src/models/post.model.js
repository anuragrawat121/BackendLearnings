const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
  },
  fileId: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Post", postSchema);
