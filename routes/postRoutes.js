import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// create post
router.post("/posts", postController.createPost);

// get all post
router.get("/posts", postController.getAllPost);

// get one post
router.get("/posts/:id", postController.getPostById);

// update post
router.put("/posts/:id", postController.updatePost);

// delete post
router.delete("/posts/:id", postController.deletePost);

export default router;
