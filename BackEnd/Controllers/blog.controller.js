const mongoose = require("mongoose")
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const Blog = require("../Models/blog.model");
const { deleteFile } = require("../Utils/deleteFile");
const getBlogs = asyncWrapper(async (req, res) => {
  const limit = req.query.limit || 9;
  const total = await Blog.countDocuments();
  const blogs = await Blog.find({} , {__v : 0}).sort({ createdAt: -1 }).limit(limit).populate("user");
  res.status(200).json({status : SUCCESS ,data : { total ,blogs }});
});



const getBlog = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const {id : user_id} = req.user;
  const blog = await Blog.aggregate([
    {
      $match: { _id: new mongoose.Types.ObjectId(id) }
    },

    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $lookup: {
        from: "comments",
        let: { blogId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$blog", "$$blogId"] }
            }
          },
          {
            $lookup: {
              from: "users",
              localField: "user",
              foreignField: "_id",
              as: "user"
            }
          },
          { $unwind: "$user" },

          {
            $addFields: {
              "user.avatar": {
                $concat: [
                  process.env.BASE_URL || "http://localhost:3000",
                  "/uploads/",
                  "$user.photo"
                ]
              },
              maniuplate: {
                            $eq: [
                              "$user._id",
                              new mongoose.Types.ObjectId(user_id)
                            ]
                          }
            }
          },
          {
            $project: {
              "user.password": 0,
              "user.__v": 0,
              "user.photo": 0
            }
          }
        ],
        as: "comments"
      }
    },
    // urls
    {
      $addFields: {
        url: {
          $concat: [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$photo"
          ]
        },
        "user.avatar": {
          $concat: [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$user.photo"
          ]
        }
      }
    },

    {
      $project: {
        photo: 0,
        "user.photo": 0,
        "user.password": 0,
        "user.__v": 0
      }
    }
  ]);
   await Blog.findByIdAndUpdate(id, {
      $inc: { views: 1 }
    });


  if (!blog || blog.length === 0) {
    return next(new AppError("Blog not found", 404));
  }
  res.status(200).json({
    status: "SUCCESS",
    blog: blog[0]
  });
});



const addBlog = asyncWrapper(async (req , res , next) => {
  const photo = req?.file?.filename;
    const {description , quote , estimatedReadingTime , title  } = req.body;
    const id = req.user.id;
    if(!title || !description || !quote  || !estimatedReadingTime || !photo){
        const error = new AppError("All fields are required" , 400 , FAIL);
        return next(error);
    }
 
    const blog = new Blog({
        title,
        description,
        quote,
        estimatedReadingTime,
        photo,
        user : id
    })
    await blog.save();
    res.status(201).json({status : SUCCESS , blog})
})



const updateBlog = asyncWrapper(async (req , res , next) => {
  const blog_id = req.params.id;
  const user_id = req.user.id;
  const blog = await Blog.findById(blog_id);

  if(!blog){
    const error = new AppError("Blog Not Found" , 404 , FAIL);
    return next(error);
  }

  if(user_id !== blog.user.toString()){
    const error = new AppError("Forbidden" , 403 , FAIL);
    return next(error);
  }
  const {description , quote , title , estimatedReadingTime} = req.body;
  const updates = {};

  if(description) updates.description = description;
  if(quote) updates.quote = quote;
  if(title) updates.title = title;
  if(estimatedReadingTime) updates.estimatedReadingTime = estimatedReadingTime;
  if(req.file) updates.photo = req.file.filename;

  if(!Object.keys(updates).length){
    const error = new AppError("must update at least one field" , 400 , FAIL);
    return next(error);
  }

  const updatedBlog = await Blog.findByIdAndUpdate(blog_id , {$set : updates} , {new : true});

  if(blog.photo) deleteFile("uploads", blog.photo);

  res.status(200).json({status : SUCCESS , blog : updatedBlog });
})


const removeBlog = asyncWrapper(async (req, res, next) => {
  const blog_id = req.params.id;
  const user_id = req.user.id;

  const blog = await Blog.findById(blog_id);
  if(!blog){
    return next(new AppError("Blog Not Found", 404, FAIL));
  }

  if(req.user.role !== "admin" && user_id !== blog.user.toString()){
    return next(new AppError("Forbidden", 403, FAIL));
  }

  await Blog.findByIdAndDelete(blog_id);

  if(blog.photo) deleteFile("uploads", blog.photo);

  res.status(200).json({status: SUCCESS, blog: null});
});

const userBlogs = asyncWrapper(async (req , res , next) => {
  const id = req.user.id;
  const blogs = await Blog.find({user : id}).populate("user");
  res.status(200).json({status : SUCCESS , blogs})
})



const trendingBlogs = asyncWrapper(async (req , res , next) => {
  const blogs = await Blog.find({}).sort({views : -1}).limit(6).populate("user");
  res.status(200).json({status : SUCCESS , blogs})
});



module.exports = {addBlog , getBlogs  , getBlog , userBlogs , updateBlog , removeBlog , trendingBlogs}