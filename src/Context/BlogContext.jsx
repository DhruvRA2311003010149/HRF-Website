import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);

  // Fetch blogs from backend on component mount
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/blogs");
        setBlogs(res.data);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      }
    };
    fetchBlogs();
  }, []);

  // Add blog via backend API and update state
  const addBlog = async (blog) => {
    try {
      const res = await axios.post("http://localhost:3000/api/blogs", blog);
      setBlogs((prevBlogs) => [res.data, ...prevBlogs]); // Add new blog at the top
    } catch (error) {
      console.error("Failed to add blog:", error);
    }
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => useContext(BlogContext);
