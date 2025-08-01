import Post from "../models/postModel.js";

const createPost = async (req, res) => {
  try {
    const { title, content, category, tag } = req.body;

    const newPost = new Post({ title, content, category, tag });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res
      .status(501)
      .json({ error: "Failed to create post", details: err.message });
  }
};

const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    if (!posts[0]) {
      res
        .status(201)
        .json({ message: "No post found. Post either deleted or not created" });
    } else {
      res.status(201).json(posts);
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to find post ", details: err.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const posts = await Post.findById(id);

    if (!posts) {
      res.status(404).json({ message: "Could Not find the post" });
    } else {
      res.status(200).json(posts);
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to get the post", details: err.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category, tags } = req.body;
    const posts = await Post.findByIdAndUpdate(id, {
      title,
      content,
      category,
      tags,
    });

    if (!posts) {
      res.status(404).json({ error: "Could not find or update the post" });
    } else {
      res.status(200).json(posts);
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to update the post", details: err.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const posts = await Post.findByIdAndDelete(id);

    if (!posts) {
      res.status(404).json({ error: "Post not found" });
    } else {
      res.status(200).json({ message: "Post deleted" });
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to delete the post", details: err.message });
  }
};

export default {
  createPost,
  getAllPost,
  getPostById,
  updatePost,
  deletePost,
};
