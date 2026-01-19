const express = require("express");
const router = express.Router();
const Blog = require("../models/Blog");

// POST /blogs: Create a new blog post
router.post("/", async (req, res) => {
  try {
    const { title, body, author } = req.body;

    // Validation
    if (!title || !body) {
      return res.status(400).json({ error: "Title and body are required" });
    }

    const blog = new Blog({
      title,
      body,
      author: author || "Anonymous",
    });

    const savedBlog = await blog.save();
    res.status(201).json(savedBlog);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /blogs: Retrieve all blog posts
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /blogs/:id: Retrieve a single blog post by its ID
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json(blog);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid blog ID" });
    }
    res.status(500).json({ error: "Server error" });
  }
});

// PUT /blogs/:id: Update a blog post by its ID
router.put("/:id", async (req, res) => {
  try {
    const { title, body, author } = req.body;

    // Validation
    if (!title || !body) {
      return res.status(400).json({ error: "Title and body are required" });
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, body, author },
      { new: true, runValidators: true },
    );

    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid blog ID" });
    }
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /blogs/:id: Delete a blog post by its ID
router.delete("/:id", async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid blog ID" });
    }
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
