import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import CreatePost from './Pages/CreatePost.jsx'

function App() {
  return (
      <Routes>
        {/* Route for viewing all posts */}
        <Route path="/" element={ <Home /> } />
        
        {/* Route for creating a post */}
        <Route path="/createPost" element={<CreatePost />} />
        
        {/* Optional: Route for viewing a specific post */}
        <Route path="/post/:id" element={<Home />} />
      </Routes>
  );
}

export default App;
