const User = require("../Models/user.model");
const Course = require("../Models/course.model");
const Chapter = require("../Models/chapter.model");
const Lecture = require("../Models/lecture.model");
const Enrollment = require("../Models/enrollment.model");
const Cart = require("../Models/cart.model");
const Review = require("../Models/review.model");
const Blog = require("../Models/blog.model");
const Comment = require("../Models/comment.model");
const StudentLecture = require("../Models/studentLecture.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const { deleteFile } = require("../Utils/deleteFile");

const getUsers = asyncWrapper(async (req , res) => {
    const users = await User.find({},{__v : false , password : false , twoFactorSecret : false});
    res.json({status : SUCCESS ,  data : {users}})
})

const getUser = asyncWrapper(async (req , res , next) => {
    const id = req.params.id;
    const user = await User.findById(id , {__v : false ,password : false , twoFactorSecret : false });
    if(!user){
       const error = new AppError("User Not Found", 404 , FAIL);
       return next(error);
    }
    res.status(200).json({status : SUCCESS , data : {user}});
})

const deleteUser = asyncWrapper(async (req , res , next) => {
    const id = req.params.id;
    const user = await User.findById(id);

    if(!user){
        const error = new AppError("User Not Found", 404 , FAIL);
        return next(error);
    }

    await User.findByIdAndDelete(id);
    if(user.photo !== "default.png"){
        deleteFile("uploads" , user.photo);
    }

    if(user.role === "instructor"){
        const courses = await Course.find({instructor : id});
        const courseIds = courses.map(c => c._id);

        const chapters = await Chapter.find({course : {$in : courseIds}});
        const chapterIds = chapters.map(ch => ch._id);

        const lectures = await Lecture.find({chapter : {$in : chapterIds}});
        await Promise.all(lectures.map(async lecture => {
            deleteFile("uploads" , lecture.video);
            await StudentLecture.deleteMany({lecture : lecture._id});
        }));

        await Lecture.deleteMany({chapter : {$in : chapterIds}});
        await Chapter.deleteMany({course : {$in : courseIds}});
        await Enrollment.deleteMany({course : {$in : courseIds}});
        await Review.deleteMany({course : {$in : courseIds}});
        await Course.deleteMany({instructor : id});

    }else{
        await Cart.deleteOne({user : id});
        await Enrollment.deleteMany({student : id});
        await Comment.deleteMany({user : id});
    }
    await Blog.deleteMany({user : id});

    res.status(200).json({status : SUCCESS , data : null})
})


module.exports = {getUsers , getUser , deleteUser};