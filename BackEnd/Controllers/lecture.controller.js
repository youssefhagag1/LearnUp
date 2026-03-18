const Course  = require("../Models/course.model")
const Chapter = require("../Models/chapter.model")
const Lecture = require("../Models/lecture.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const { deleteFile } = require("../Utils/deleteFile");


const addLecture = asyncWrapper(async (req , res , next) => {
    const {id , title } = req.body; 
    if(!req?.file?.filename || !id || !title) {
        const error = new AppError("all fields are required", 400 , FAIL);
        return next(error);
    };
    const chapter = await Chapter.findById(id).populate("course" , "instructor");
    if(!chapter){
        const error = new AppError("chapter not found", 404 , FAIL);
        return next(error);
    }
    if(!chapter.course.instructor.equals(req.user.id)){
        const error = new AppError("Forebidden", 403 , FAIL);
        return next(error);
    }
    const lastLecture = await Lecture.findOne({chapter : id}).sort("-order");
    
    const lecture = new Lecture({
        chapter : id,
        title,
        video : req.file.filename,
        order : lastLecture ? lastLecture.order + 1 : 1
    });
    await lecture.save();
    await Course.findByIdAndUpdate(
    chapter.course._id,
    { $inc: { numLectures: 1 } , $set : {status : "published"} }
    );
    res.status(201).json({status : SUCCESS , lecture});
})


const updateLecture = asyncWrapper( async (req , res , next) => {
    const id = req.params.id; 
    const updates = {};
    console.log(req.body)
    if(req.body.title) updates.title = req.body.title;
    if(req.file?.filename) updates.video = req.file.filename;
    if(Object.keys(updates).length === 0) {
        const error = new AppError("At least one field is required.", 400 , FAIL);
        return next(error);
    };
    const lecture = await Lecture.findById(id).populate({
        path : "chapter",
        populate : {
            path : "course",
            select : "instructor"
        }
    });

    if(!lecture){
        const error = new AppError("Lecture not found", 404 , FAIL);
        return next(error);
    };
    if(!lecture.chapter.course.instructor.equals(req.user.id)) {
        const error = new AppError("Forebidden", 403 , FAIL);
        return next(error);
    }
    deleteFile("uploads", lecture.video);
    for(let key in updates){
        lecture[key] = updates[key];
    }
    await lecture.save();
    res.status(200).json({status : SUCCESS , data : {lecture}})
})


const deleteLecture = asyncWrapper( async (req , res , next) => {
    
    const id = req.params.id;   
     const lecture = await Lecture.findById(id).populate({
        path : "chapter",
        populate : {
            path : "course",
            select : "instructor"
        }
    });
    if(!lecture){
        const error = new AppError("Lecture not found", 404 , FAIL);
        return next(error);
    };
    if(!lecture.chapter.course.instructor.equals(req.user.id)) {
        const error = new AppError("Forebidden", 403 , FAIL);
        return next(error);
    }
    deleteFile("uploads", lecture.video);
    await Lecture.findByIdAndDelete(id);
    res.status(200).json({status : SUCCESS , data : null});
})


module.exports = {addLecture , updateLecture , deleteLecture};

