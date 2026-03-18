const User = require("../Models/user.model");
const StudentLecture = require("../Models/studentLecture.model");
const Enrollment = require("../Models/enrollment.model");
const Course = require("../Models/course.model");
const Chapter = require("../Models/chapter.model");
const Lecture = require("../Models/lecture.model");
const Review = require("../Models/review.model")
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");

const studentWatchLecture = asyncWrapper( async (req, res , next) => {
  const student_id = req.user.id;
  const lecture_id = req.params.id;

  const lecture = await Lecture.findById(lecture_id).populate({
    path: "chapter",
    populate: { path: "course" }
  });

  if (!lecture) {
    const error = new AppError( "Lecture Not Found", 404 , FAIL);
    return next(error);
  }

  const alreadyWatched = await StudentLecture.findOne({
    student: student_id,
    lecture: lecture_id
  });

  if (alreadyWatched) {
    const error = new AppError( "Lecture already watched", 400 , FAIL);
    return next(error);
  }

  const enrollment = await Enrollment.findOne({
    student: student_id,
    course: lecture.chapter.course._id
  });
  

  if (!enrollment) {
     const error = new AppError( "Forebidden", 403 , FAIL);
    return next(error);
  }

  let numLectures = lecture.chapter.course.numLectures;
  const progress = Math.min(
    100,
    Math.ceil(enrollment.progress + (100 / numLectures))
  );

  enrollment.progress = progress;
  await enrollment.save();

  await StudentLecture.create({
    student: student_id,
    lecture: lecture_id,
    isWatched: true,
    watchedAt: Date.now()
  });

  res.status(200).json({status : SUCCESS , watch : true});
})


const studentCourses = asyncWrapper( async (req, res , next) => {
        const student_id = req.user.id;
        const courses = await Enrollment.find({ student: student_id } , {student : 0 , __v : 0}).populate("course");

        if (!courses) {
            const error = new AppError("No courses found ",404 , FAIL );
            return next(error);
        }

        res.status(200).json({status : SUCCESS ,  courses });
})

const studentCourse = asyncWrapper(async (req,res , next) => {
    const student_id = req.user.id;
    const course_id = req.params.id;
    const enrollment = await Enrollment.findOne({ student: student_id , course : course_id });
    if(!enrollment){
        const error = new AppError("course not found for this student",404 , FAIL );
        return next(error);
    }
    let course = await Course.findById(course_id).populate("instructor");
    const instractorCoursesLength = (await Course.find({instructor : course.instructor.id})).length;
    let chapters = await Chapter.find({course : course_id} , {_id : 1 , title : 1}).sort("order");
    const fullChapters = [];
    for(let chapter of chapters){
        const fullLecs = [];
        const lectures = await Lecture.find({chapter : chapter._id} , {chapter : 0});
        for(let lecture of lectures){
            const studentLec = await StudentLecture.findOne({student : student_id , lecture : lecture.id});
            fullLecs.push({...lecture.toObject() , isWatched : studentLec?.isWatched || false })
        }
        fullChapters.push({...chapter.toObject() , lectures : fullLecs});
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
        console.log(enrollment.progress)//8
    course = {
      ...course.toObject() ,
       numStudents : enrollments,
      reviwes ,
      rate_persents,
      chapters : fullChapters ,
      numCourses : instractorCoursesLength ,
      allow_review : enrollment.progress === 100 ? true : false
     };
    res.status(200).json({status : SUCCESS , course})
})

const studentInfo = asyncWrapper(async (req,res , next) => {
    const student_id = req.params.id;
    const student = await User.findById(student_id , {password : 0 , __v : 0});
    if(!student){
        const error = new AppError("student not found",404 , FAIL );
        return next(error);
    }
    const courses = await Enrollment.find({student : student_id} , {student : 0 , __v : 0}).populate("course");
    res.status(200).json({status : SUCCESS , info : {student , courses}});
})


module.exports = {studentWatchLecture , studentCourses , studentCourse , studentInfo};
