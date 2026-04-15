import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../index.css';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
    const [posts, setPosts] = useState([]); // Define the state
    // Get ID if you are viewing a specific user/category

    useEffect(() => {
        // If 'id' exists, fetch one. If not, fetch all.
        const url = 'http://localhost:8000/api/v1/posts/';

        axios.get(url)
            .then((response) => {
                // Check if your API returns data.posts or just data
                if (response.data.success) {
                    setPosts(response.data.posts);
                }
            })
            .catch(error => console.error("Error fetching posts:", error));
    });

    return (
        <div className="home-container">
            <h1>Home Page</h1>
            {/* This changes the URL to /create without a page reload */}
            <Link to="/createPost" className="your-button-class">
                Go to Create Post
            </Link>
            <h1 className="home-title">Recent Posts</h1>
            <div className="posts-grid">
                {posts.map((post) => (
                    <div className="post-card" key={post._id}>
                        <img className="postImage" src={post.postImage || post.post} alt="Post" />
                        <div className="post-content">
                            <p className="postCaption">{post.caption}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
