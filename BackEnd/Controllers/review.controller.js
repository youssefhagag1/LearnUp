const Review = require("../Models/review.model");
const Enrollment = require("../Models/enrollment.model");
const Course = require("../Models/course.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");

const addReview = asyncWrapper(async (req , res , next) => {
    const {course_id , rate , comment} = req.body;
    const student_id = req.user.id;
    const isEnroll = await Enrollment.findOne({course : course_id , student : student_id});
    if(!isEnroll){
        const error = new AppError("Not Enroll", 400 , FAIL);
        return next(error);
    }
    if(isEnroll.progress !== 100){
        const error = new AppError("Must complete Course to Add review", 400 , FAIL);
        return next(error);
        
    }
    const prevReviews = await Review.find({course : course_id});
    const newRate = Math.round((prevReviews.reduce((acc , current) =>  acc + current.rate , 0) + rate) / (prevReviews.length + 1));
    await Course.findByIdAndUpdate(course_id , {$set : {rate : newRate}});

    const review = new Review({
        user : student_id,
        course : course_id,
        rate,
        comment
    })
    await review.save();
    res.status(201).json({status : SUCCESS , review})
})

const topReviews = asyncWrapper(async (req, res , next) => {
  const reviews = await Review.aggregate([
    { $sort: { rate: -1, createdAt: -1 } },

    {
      $group: {
        _id: {
          user: "$user",
          course: "$course",
        },
        review: { $first: "$$ROOT" }
      }
    },

    { $replaceRoot: { newRoot: "$review" } },
    { $limit: 6 },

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
        }
      }
    },

    {
      $lookup: {
        from: "courses",
        localField: "course",
        foreignField: "_id",
        as: "course"
      }
    },
    { $unwind: "$course" },
  ]);

  res.status(200).json({
    status : SUCCESS,
    reviews
  });
});


module.exports = {addReview , topReviews}

