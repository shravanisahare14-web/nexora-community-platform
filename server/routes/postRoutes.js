import express from "express"

import {

  createPost,
  getPosts

} from "../controllers/postController.js"

import protect from "../middleware/authMiddleware.js"

import Post from "../model/Post.js"

const router = express.Router()

/* GET POSTS */

router.get(
  "/",
  getPosts
)

/* SEARCH POSTS */

router.get(
  "/search/:query",

  async (req,res)=>{

    try{

      const posts = await Post.find({

        title:{
          $regex:req.params.query,
          $options:"i"
        }

      })

      .populate("author","name")

      res.json(posts)

    }

    catch(error){

      res.status(500).json({
        message:error.message
      })

    }

  }

)

/* CREATE POST */

router.post(
  "/",
  protect,
  createPost
)

export default router