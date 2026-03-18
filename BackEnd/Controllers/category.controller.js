const asyncWrapper = require("../middleware/asyncWrapper");
const Course = require("../Models/course.model");
const Chapter = require("../Models/chapter.model")
const Lecture = require("../Models/lecture.model")
const { SUCCESS } = require("../Utils/statusText");

const getCategories = asyncWrapper(async (req, res, next) => {
    const categories = await Course.aggregate([
        {
            $group: {
                _id: "$category",    
                count: { $sum: 1 }  
            }
        },
        {
            $project: {
                _id: 0,
                category: "$_id",
                count: 1
            }
        }
    ]);
    res.json({ status: "success", categories });
});


const getCategory = asyncWrapper(async (req, res) => {
  const limit = Number(req.query.limit) || 9;
  const page = Number(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const totalCourses = await Course.countDocuments({category : req.params.category});
  const courses = await Course.find({category : req.params.category})
    .skip(skip)
    .limit(limit)
    .populate("instructor");
    const fullCourses = [];
    for(let course of courses){
      let numLectures = 0;
      const chapters = await Chapter.find({course : course.id });
      for(let chapter of chapters){
        const lecturesLength = (await Lecture.find({chapter : chapter._id})).length;
        numLectures += lecturesLength;
      }
      fullCourses.push({...(course.toObject()) , numLectures})
    }
    

  res.status(200).json({
    status: SUCCESS,
    results: courses.length,      
    total: totalCourses,           
    currentPage: page,
    totalPages: Math.ceil(totalCourses / limit),
    courses : fullCourses,
  });
});

module.exports = {getCategories , getCategory};