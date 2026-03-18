const Course = require("../Models/course.model");
const Chapter = require("../Models/chapter.model");
const Lecture = require("../Models/lecture.model");
const { deleteFile } = require("../Utils/deleteFile");
const asyncWrapper = require("../middleware/asyncWrapper")
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");


const getChapter = asyncWrapper(async (req , res , next) => {
  const chapter_id = req.params.id;
  let chapter = await Chapter.findById(chapter_id , {__v : 0});
  if(!chapter){
    const error = new AppError("Chapter Not Found" , 404 , FAIL);
    return next(error);
  }
  const course = await Course.findById(chapter.course).select("instructor");
  if(!course.instructor == req.user.id){
    const error = new AppError("Forbidden" , 403 , FAIL);
    return next(error);
  }
  const lectures = await Lecture.find({chapter : chapter_id} , {chapter : 0 }).sort("order");
  chapter = {...(chapter.toObject()) , lectures}
  res.status(200).json({status : SUCCESS ,chapter })
})

const addChapter = asyncWrapper(async (req, res, next) => {
  const { id, title } = req.body;

  if (!id || !title) {
    return next(new AppError("all fields are required.", 400, FAIL));
  }

  const course = await Course.findById(id).select("instructor");

  if (!course) {
    return next(new AppError("course not found", 404, FAIL));
  }

  if (!course.instructor.equals(req.user.id)) {
    return next(new AppError("Forbidden", 403, FAIL));
  }

  const lastChapter = await Chapter.findOne({ course: id })
    .sort("-order");

  const newOrder = lastChapter ? lastChapter.order + 1 : 1;

  const chapter = new Chapter({
    course: id,
    title,
    order: newOrder,
  });

  await chapter.save();

  res.status(201).json({
    status: SUCCESS,
    chapter,
  });
});


const updateChapter = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const { title } = req.body;

  if (!title) {
    return next(new AppError("Title is required.", 400, FAIL));
  }

  let chapter = await Chapter.findById(id).populate("course", "instructor");

  if (!chapter) {
    return next(new AppError("Chapter not found", 404, FAIL));
  }

  if (!chapter.course.instructor.equals(req.user.id)) {
    return next(new AppError("Forbidden", 403, FAIL));
  }

  chapter.title = title;
  await chapter.save();

  const lectures = await Lecture.find({chapter : id} , {chapter : 0 }).sort("order");
  chapter = {...(chapter.toObject()) , lectures}

  res.status(200).json({ status: SUCCESS,chapter });
});

const deleteChapter = asyncWrapper(async(req , res , next)=>{
  const chapter_id = req.params.id;
  const instructor_id = req.user.id;
  const chapter = await Chapter.findById(chapter_id).populate("course");
  if(!chapter){
     const error = new AppError("Chapter not found", 404 , FAIL);
    return next(error);
  }
  if(!chapter.course.instructor.equals(instructor_id)){
     const error = new AppError("Forebidden", 403 , FAIL);
    return next(error);
  }
  const chapterLectures = await Lecture.find({chapter : chapter_id});
  for(let lecture of chapterLectures){
    deleteFile("uploads" , lecture.video);
    await Lecture.findByIdAndDelete(lecture._id);
  }
  await Chapter.findByIdAndDelete(chapter_id);
  res.status(200).json({status : SUCCESS , data : {data : null}});
})


module.exports = {getChapter , addChapter , updateChapter , deleteChapter}