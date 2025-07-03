import React, { useState } from 'react';
import { useBlog } from './Context/Blogcontext';
import { useNavigate } from 'react-router-dom';  

function AddBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { addBlog } = useBlog();
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBlog = { title, content };
    addBlog(newBlog);
    setTitle('');
    setContent('');
    navigate("/blogs");  
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="bg-gray-700 p-8 rounded-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Add a New Blog</h2>

        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-600 text-white"
          required
        />

        <textarea
          placeholder="Enter blog content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 mb-4 h-40 rounded bg-gray-600 text-white"
          required
        />

        <button
          type="submit"
          className="w-full p-2 bg-blue-500 hover:bg-blue-600 rounded"
        >
          Submit Blog
        </button>
      </form>
    </div>
  );
}

export default AddBlog;
