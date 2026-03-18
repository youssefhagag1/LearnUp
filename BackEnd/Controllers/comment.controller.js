const asyncWrapper = require("../middleware/asyncWrapper");
const Comment = require("../Models/comment.model");
const Blog = require("../Models/blog.model");
const AppError = require("../Utils/appError");
const { FAIL, SUCCESS } = require("../Utils/statusText");

const addComment = asyncWrapper(async (req, res, next) => {
  const { description } = req.body;
  const user_id = req.user.id;
  const blog_id = req.params.id;

  if (!description) {
    return next(new AppError("Comment description is required", 400, FAIL));
  }

  const blog = await Blog.findById(blog_id);
  if (!blog) {
    return next(new AppError("Blog not found", 404, FAIL));
  }

  const comment = new Comment({
    user: user_id,
    blog: blog_id,
    description
  });

  await comment.save();
  res.status(201).json({ status: SUCCESS, comment });
});

const updateComment = asyncWrapper(async (req, res, next) => {
  const { description } = req.body;
  const user_id = req.user.id;
  const { id } = req.params;

  const comment = await Comment.findById(id);
  if (!comment) {
    return next(new AppError("Comment not found", 404, FAIL));
  }

  if (comment.user.toString() !== user_id) {
    return next(new AppError("Forbidden", 403, FAIL));
  }

  comment.description = description;
  await comment.save();

  res.status(200).json({ status: SUCCESS, comment });
});

const deleteComment = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const user_id = req.user.id;

  const comment = await Comment.findById(id);
  if (!comment) {
    return next(new AppError("Comment not found", 404, FAIL));
  }

  if (comment.user.toString() !== user_id) {
    return next(new AppError("Forbidden", 403, FAIL));
  }

  await Comment.findByIdAndDelete(id);
  res.status(200).json({ status: SUCCESS, data: null });
});

module.exports = { addComment, updateComment, deleteComment };
