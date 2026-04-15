import React from "react";
import axios from "axios"; // Import Axios
import { useNavigate } from "react-router-dom"; // Import hook, not component

function CreatePost() {
  const navigate = useNavigate(); // Initialize the navigate function

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    try {
      // Axios automatically handles the JSON conversion and headers for FormData
      const response = await axios.post(
        'http://localhost:8000/api/v1/posts/createPost',
        formData
      );

      // Axios puts the response body in .data
      if (response.status === 200 || response.data.success) {
        alert("Post created successfully!");
        navigate('/'); // Navigate to the Home route
      }
    } catch (error) {
      console.error("Error creating post:", error.response?.data || error.message);
      alert("Failed to create post");
    }
  };

  return (
    <div className="create-post-container">
      <h2>Create a New Post</h2>
      <form onSubmit={handleSubmit}>
        <input name="caption" type="text" placeholder="Caption" required />
        <input name="postImage" type="file" required />
        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
