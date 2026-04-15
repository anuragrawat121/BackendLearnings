import mongoose, { Schema } from "mongoose";

const postSchema = new Schema({
  post: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
  },
});

const postModel = mongoose.model("post" , postSchema);

export default postModel ;
