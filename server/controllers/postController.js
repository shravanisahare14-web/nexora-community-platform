import Post from "../model/Post.js"

/* CREATE POST */

export const createPost = async (req,res) => {

  try{

    const {
      title,
      content,
      category
    } = req.body

    const post = await Post.create({

      title,
      content,
      category,
      author:req.user.id

    })

    res.status(201).json(post)

  }

  catch(error){

    res.status(500).json({
      message:error.message
    })

  }

}

/* GET POSTS */

export const getPosts = async (req,res) => {

  try{

    const posts = await Post.find()

      .populate("author","name email")

      .sort({ createdAt:-1 })

    res.json(posts)

  }

  catch(error){

    res.status(500).json({
      message:error.message
    })

  }

}