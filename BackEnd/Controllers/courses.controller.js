const Course = require("../Models/course.model");
const Chapter = require("../Models/chapter.model");
const Lecture = require("../Models/lecture.model");
const Enrollment = require("../Models/enrollment.model");
const Cart = require("../Models/cart.model");
const Review = require("../Models/review.model")
const { deleteFile } = require("../Utils/deleteFile");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");

const getCourses = asyncWrapper(async (req, res) => {
  const limit = Number(req.query.limit) || 9;
  const page = Number(req.query.page) || 1;
  const skip = (page - 1) * limit
  const {level , price , rate , search} = req.query
  const filter = {}
  if(search){
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } }
    ]
  }
  
  if(level) filter.level = level

  if(price?.toLowerCase() === "paid"){
    filter.price = {$gt : 0}
  } else if(price?.toLowerCase() === "free"){
    filter.price = 0
  }

  if(rate) filter.rate = {$lte : rate}

  filter.status = "published";
  const totalCourses = await Course.countDocuments(filter);
  const courses = await Course.find(filter).skip(skip).limit(limit).populate("instructor" , "-password -__v").sort("-createdAt");

  res.status(200).json({
    status: SUCCESS,
    data : {
      results: courses.length,
      totalCourses,
      courses,
      currentPage: page,
      totalPages: Math.ceil(totalCourses / limit),
    }
  });

});
const getCourseChapters = asyncWrapper( async (req, res , next) => {
  const course_id = req.params.id; 
  const course = await Course.findById(course_id);
  if (!course.instructor.equals(req.user.id)) {
  const error = new AppError("Forbidden", 403, FAIL);
  return next(error);
}

  const chapters = await Chapter.find({ course: course_id }, { __v: 0, course: 0 }).sort("order");

  const fullChapters = [];
  for (let chapter of chapters) {
    const lectures = await Lecture.find({ chapter: chapter._id }, { chapter: 0 }).sort("order");
    fullChapters.push({...(chapter.toObject()) , lectures});
  }

  res.status(200).json({status : SUCCESS ,  chapters : fullChapters });
})


const getCourse = asyncWrapper(async (req, res, next) => {

      let course = await Course.findById(req.params.id).populate("instructor" , "-password -__v");
      const instractorCoursesLength = (await Course.find({instructor : course.instructor.id})).length;

      if (!course) {
        const error = new AppError("Course Not Found", 404, FAIL);
        return next(error);
      }
      const enrollments = (await Enrollment.find({course : req.params.id})).length;
      const reviwes = await Review.find({course : req.params.id} , {course : 0 , __v : 0}).populate("user" , "-password -__v");
      const rate_persents = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0
    };

    const rates = reviwes.map(r => r.rate);
    const total = rates.length;

    if(total > 0){
      const temp = {};
    let sum = 0;

    for (let rate of rates) {
      temp[rate] = (temp[rate] || 0) + 100 / total;
    }

    for (let key in rate_persents) {
      rate_persents[key] = Math.floor(temp[key] || 0);
      sum += rate_persents[key];
    }

    let diff = 100 - sum;

    for (let key in rate_persents) {
      if (diff === 0) break;
      rate_persents[key]++;
      diff--;
    }
    }

      const chapters = await Chapter.find({ course: req.params.id }, { __v: 0, course: 0 }).sort("order");
      const fullChapters = [];
      let numLectures = 0;

      for (let chapter of chapters) {
        const lectures = await Lecture.find({ chapter: chapter._id } , {__v : 0 , video : 0 , chapter : 0}).sort("order");
        numLectures+= lectures.length;
        
        const lecturesWithoutUrl = lectures.map(lec => {
          const obj = lec.toObject();
          delete obj.url; 
          return obj;
        });

        fullChapters.push({ ...(chapter.toObject()) , lectures: lecturesWithoutUrl });
      }

      course = { ...(course.toObject()), chapters: fullChapters , numLectures , numStudents : enrollments , reviwes , rate_persents , numCourses : instractorCoursesLength };

      res.status(200).json({ status: SUCCESS, course });
});


const addCourse = asyncWrapper( async (req, res , next) => {
  const {
    title,
    category,
    price,
    off,
    level,
    duration,
    description,
    overview,
    whoShouldEnroll,
    features,
    
  } = req.body;

  const posterFile = req.files?.poster?.[0];
  const videoFile = req.files?.video?.[0];

  if (
    !title || !category || !price || !level || !duration || !off ||
      !description || !overview ||
    !whoShouldEnroll || !features  ||
    !posterFile || !videoFile
  ) {
    const error = new AppError("All fields are required", 400 , FAIL);
    return next(error);
  }

  const course = new Course({
    title,
    category,
    price : price - (price * (off / 100)),
    off,
    level,
    duration,
    description,
    overview,
    whoShouldEnroll,
    features,
    instructor : req.user.id,
    intro: {
      poster: posterFile.filename,
      video: videoFile.filename
    }
  });

  await course.save();
  await course.populate("instructor");

  res.status(201).json({status : SUCCESS , course});
})

const updateCourse = asyncWrapper(async (req , res) => {
  const updates = {};
  const id = req.params.id; 
  const role = req.user.role;
  const course = await Course.findById(id);
  if(role === "instructor"){
    if(course.instructor != req.user.id){
      const error = new AppError("Forebidden", 403 , FAIL);
      return next(error);
    }
  }
  const posterFile = req.files?.poster?.[0];
  const videoFile = req.files?.video?.[0];

  if (req.body.price) updates.price = req.body.price;
  if (req.body.off) updates.off = req.body.off;
  if (req.body.title) updates.title = req.body.title;
  if (req.body.category) updates.category = req.body.category;
  if (req.body.level) updates.level = req.body.level;
  if (req.body.description) updates.description = req.body.description;
  if (req.body.duration) updates.duration = req.body.duration;
  if (req.body.whoShouldEnroll) updates.whoShouldEnroll = req.body.whoShouldEnroll;
  if (req.body.features) updates.features = req.body.features;
  if (req.body.overview) updates.overview = req.body.overview;


  if(Object.keys(updates).length === 0) {
    const error = new AppError("At least one field is required.", 400 , FAIL);
    return next(error);
  }
  for(let key in updates){
    course[key] = updates[key];
  }

  if(posterFile){
    deleteFile("uploads" , course.intro.poster);
    course.intro.poster = posterFile.filename;
  }
  if(videoFile){
    deleteFile("uploads" , course.intro.video);
    course.intro.video = videoFile.filename;
  }

  await course.save();

  res.status(200).json({status : SUCCESS , data : {course}})

})

const deleteCourse = asyncWrapper(async(req , res , next) => {
  const id = req.params.id; 
  const role = req.user.role;
  const course = await Course.findById(id);
  if(role === "instructor"){
    if(course.instructor != req.user.id){
      const error = new AppError("Forebidden" , 403 , FAIL);
      return next(error);
    }
  }
  await Enrollment.deleteMany({course : id});
  await Cart.updateMany(
    { courses: id }, 
    { $pull: { courses: id } }
  );

  
const chapterIds = await Chapter.find({ course: id }).distinct("_id");

await Lecture.deleteMany({ chapter: { $in: chapterIds } });

await Chapter.deleteMany({ course: id });


  const deletedCourse = await Course.findByIdAndDelete(id);

  
  if(!deletedCourse){
      const error = new AppError("Course Not Found", 404 , FAIL);
      return next(error);
  }
  deleteFile("uploads" , course.intro.poster);
  deleteFile("uploads" , course.intro.video);
  res.status(200).json({status : SUCCESS ,data : null})
})



module.exports = {getCourses , getCourse , getCourseChapters ,  addCourse , deleteCourse , updateCourse};
