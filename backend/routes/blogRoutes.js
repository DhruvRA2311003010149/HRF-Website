const express = require('express');
const Blog = require('../models/Blog');

const router = express.Router();

// GET all blogs
router.get('/', async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

// POST a new blog
router.post('/', async (req, res) => {
  const { title, content } = req.body;
  try {
    const newBlog = new Blog({ title, content });
    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create blog' });
  }
});

module.exports = router;
