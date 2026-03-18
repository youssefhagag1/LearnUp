const mongoose = require("mongoose");
const Course = require("../Models/course.model");
const User = require("../Models/user.model")
const Enrollment = require("../Models/enrollment.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const AppError = require("../Utils/appError")

const getInstructors = asyncWrapper(async (req, res) => {
  const instructors = await User.find({ role: "instructor" }, { password: 0, __v: 0 , twoFactorEnabled : 0 , provider : 0 , role : 0 , twoFactorSecret : 0 });
  res.status(200).json({ status: SUCCESS, instructors });
});

const getInstructor = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  let instructor = await User.findById(id, { password: 0, __v: 0 , twoFactorEnabled : 0 , provider : 0 , role : 0 , twoFactorSecret : 0})
  if (!instructor) {
    const error = new AppError("User Not Found", 404, FAIL);
    return next(error)
  }
  const courses = await Course.find({instructor : id } , {__v : 0});
  instructor = {...instructor.toObject() , courses}
  res.status(200).json({ status: SUCCESS, instructor });
});

const getInstructorCourses = asyncWrapper(async (req , res) => {
  const {id} = req.user;
  const limit = req.query.limit || 10;
  const page = req.query.page || 1;
  const skip = (page - 1) * limit;
  const draft = await Course.find({instructor : id , status : "draft"}).skip(skip).limit(limit);
  let publishedDocs  = await Course.find({instructor : id , status : "published"}).skip(skip).limit(limit);
  
   const published = await Promise.all(
    publishedDocs.map(async (course) => {
      const numStudents = await Enrollment.countDocuments({ course: course._id });
      return { ...course.toObject(), numStudents };
    })
  );

  res.status(200).json({status : SUCCESS , courses : {draft , published}});
});
const getInstructorStudents = asyncWrapper(async (req, res) => {

  const { id } = req.user;

  const instructorCourses = await Course.find({ instructor: id });

  const courseIds = instructorCourses.map(course => course._id);

  const studentsOfInstructor = await Enrollment.aggregate([
  {
    $match: {
      course: { $in: courseIds }
    }
  },
  {
    $group: {
      _id: "$student",
      count: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "student"
    }
  },
  {
    $unwind: "$student"
  },
  {
  $addFields: {
    avatar: {
      $concat: [
        process.env.BASE_URL || "http://localhost:3000",
        "/uploads/",
        "$student.photo"
      ]
    }
  }
},
{
  $project: {
    _id: 0,
    id: "$student._id",
    first_name: "$student.first_name",
    last_name: "$student.last_name",
    email: "$student.email",
    coursesCount: "$count",
    avatar : 1
  }
}
]);

  res.json({
    status : SUCCESS,
    students: studentsOfInstructor
  });

});
const getStudentInfo = asyncWrapper(async(req , res) => {
  const {id} = req.params;
  const{id : instructor_id} = req.user;
  const student = await User.findById(id , {twoFactorEnabled : 0 , provider : 0 , role : 0})
  const instructorCourses = await Course.find({instructor : instructor_id});
  const coursesIds = instructorCourses.map(c => c._id)
  const studentCourses = await Enrollment.find({student : id , course : {$in : coursesIds}} , {student : 0}).populate("course");
  res.status(200).json({status : SUCCESS, info : {student , courses : studentCourses} })
})

const getInstructorRate = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  const avg = await Course.aggregate([
    {
      $match: {
        instructor: new mongoose.Types.ObjectId(id)
      }
    },
    {
      $group: {
        _id: null,
        averageRate: { $avg: "$rate" },
      }
    }
  ]);

  res.status(200).json({
    status : SUCCESS,
    rate: avg[0].averageRate,
  });
});

const getStudentStatistics = asyncWrapper(async (req, res) => {
  const { id } = req.user;

  // Get all instructor's courses
  const instructorCourses = await Course.find({ instructor: id });
  const courseIds = instructorCourses.map(course => course._id);

  // Get current month date range
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  // 1. Total unique students
  const totalStudents = await Enrollment.distinct('student', { 
    course: { $in: courseIds } 
  });

  // 2. New students this month
  const newStudentsThisMonth = await Enrollment.countDocuments({
    course: { $in: courseIds },
    enrolledAt: { $gte: startOfMonth, $lte: endOfMonth }
  });

  // 3. Active students (progress > 0)
  const activeStudents = await Enrollment.distinct('student', {
    course: { $in: courseIds },
    progress: { $gt: 0 }
  });

  // 4. Average student progress
  const progressStats = await Enrollment.aggregate([
    {
      $match: {
        course: { $in: courseIds }
      }
    },
    {
      $group: {
        _id: null,
        averageProgress: { $avg: "$progress" }
      }
    }
  ]);

  const averageProgress = progressStats.length > 0 
    ? Math.round(progressStats[0].averageProgress)
    : 0;

  res.status(200).json({
    status: SUCCESS,
    statistics: {
      totalStudents: totalStudents.length,
      newStudentsThisMonth,
      activeStudents: activeStudents.length,
      averageProgress
    }
  });
});

const getInstructorEarnings = asyncWrapper(async (req, res) => {
  const { id } = req.user;
  const instructorCourses = await Course.find({ instructor: id });
  const courseIds = instructorCourses.map(course => course._id);
  const ernaings = await Enrollment.find({course : {$in : courseIds}}).populate("student" , "first_name last_name").populate("course" , "title price");
  const totalEarnings = ernaings.reduce((total, enrollment) => {
    return total + enrollment.course.price;
  }, 0);
  res.status(200).json({
    status : SUCCESS,
    earnings : {
      totalEarnings,
      details : ernaings  
    }
  })
})

const getInstructorStatistics = asyncWrapper(async (req, res) => {
  const { id } = req.user;

  const instructorCourses = await Course.find({ instructor: id });
  const courseIds = instructorCourses.map(course => course._id);

  const students = await Enrollment.distinct("student", {
    course: { $in: courseIds }
  });

  const instructorAvg = await Course.aggregate([
    {
      $match: { instructor: new mongoose.Types.ObjectId(id) }
    },
    {
      $group: {
        _id: null,
        averageRate: { $avg: "$rate" }
      }
    }
  ]);

  const earnings = await Enrollment
    .find({ course: { $in: courseIds } })
    .populate("course", "price");

  const totalEarnings = earnings.reduce(
    (total, e) => total + e.course.price,
    0
  );

  res.json({
    status: SUCCESS,
    insStats: {
      totalCourses: instructorCourses.length,
      totalStudents: students.length,
      rate: instructorAvg[0]?.averageRate || 0,
      totalEarnings
    }
  });
});

const getStudentsPerMonth = asyncWrapper(async (req, res) => {
  const { id } = req.user;
  const instructorCourses = await Course.find({ instructor: id });
  const courseIds = instructorCourses.map(course => course._id);
  const studentsPerMonth = await Enrollment.aggregate([
    {
      $match: {
        course: { $in: courseIds }
      }
    },
    {
      $group: {
        _id: { $month: "$enrolledAt" },
        students: { $sum: 1 }
      }
    },
    {
      $addFields: {
        month: {
          $arrayElemAt: [
            [
              "Jan","Feb","Mar","Apr","May","Jun",
              "Jul","Aug","Sep","Oct","Nov","Dec"
            ],
            { $subtract: ["$_id", 1] }
          ]
        }
      }
    },
    {
      $project: {
        _id: 0,
        month: 1,
        students: 1
      }
    },
    {
      $sort: { month: 1 }
    }
  ]);
  res.status(200).json({status : SUCCESS , studentsPerMonth});
})
const getEarningsPerMonth = asyncWrapper(async (req, res) => {
  const { id } = req.user;

  const courses = await Course.find({ instructor: id });
  const coursesIds = courses.map(course => course._id);

  const earnings = await Enrollment.aggregate([
    {
      $match: { course: { $in: coursesIds } }
    },

    {
      $lookup: {
        from: "courses",
        localField: "course",
        foreignField: "_id",
        as: "course"
      }
    },

    {
      $unwind: "$course"
    },

    {
      $group: {
        _id: { $month: "$enrolledAt" },
        amount: { $sum: "$course.price" }
      }
    },
    {
      $addFields: {
        month: {
          $arrayElemAt: [
            [
              "Jan","Feb","Mar","Apr","May","Jun",
              "Jul","Aug","Sep","Oct","Nov","Dec"
            ],
            { $subtract: ["$_id", 1] }
          ]
        }
      }
    },
    {
      $project: {
        _id: 0,
        month: 1,
        amount: "$amount"
      }
    },

    {
      $sort: { month: 1 }
    }
  ]);

  res.json({ status: "SUCCESS", earningsPerMonth: earnings });
});

const getMostActiveteStudents = asyncWrapper(async (req, res) => {
  const {id} = req.user;
  const courses = await Course.find({ instructor: id });
  const coursesIds = courses.map(course => course._id);
  const highestStudents = await Enrollment.aggregate([
    {
      $match: { course: { $in: coursesIds } }
    },
    {
      $group : {
        _id : "$student",
        avgProgress : {$avg : "$progress"}
      }
    },
    {
      $lookup : {
        from : "users",
        localField : "_id",
        foreignField : "_id",
        as : "student"
      }
    },
    {
      $unwind : "$student"
    },
    {
      $addFields : {
        
        avatar : {
          $concat : [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$student.photo"
          ]

      }
    },
  },
      {
      $project : {
        _id : 0,
        id : "$student._id",
        first_name : "$student.first_name",
        last_name : "$student.last_name",
        email : "$student.email",
        avgProgress : 1,
        avatar : 1
      }
    },
    {
     $sort : {avgProgress : -1}
    },
    {
      $limit : 4
    }

])
res.status(200).json({status : SUCCESS , students : highestStudents })
})

const getHighestEnrolledCourses = asyncWrapper(async (req, res) => {
  const {id} = req.user;
  const courses = await Course.find({ instructor: id });
  const coursesIds = courses.map(course => course._id);
  const highestEnrolled = await Enrollment.aggregate([
    {
      $match: { course: { $in: coursesIds } }
    },
    {
      $group: {
        _id: "$course",
        studentsCount: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: "courses",
        localField: "_id",
        foreignField: "_id",
        as: "course"
      }
    },
    {
      $unwind: "$course"
    },
    {
      $addFields: {
        poster: {
          $concat: [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$course.intro.poster"
          ]
        }
      }

    },
    {
      $project: {
        _id: 0,
        id: "$course._id",
        title: "$course.title",
        description: "$course.description",
        rate: "$course.rate",
        price: "$course.price",
        off : "$course.off",
        level : "$course.level",
        studentsCount: 1,
        poster: 1
      }
    },
    {
      $sort: { studentsCount: -1 }
    },
    {
      $limit: 4
    }
  ]);
  res.status(200).json({ status: SUCCESS, courses: highestEnrolled });
})

const getHighestRatedInstructors =  asyncWrapper(async  (req , res) => {
  const highestRatedInstructors = await Course.aggregate([
    {
      $group : {
        _id : "$instructor",
        rate : {$avg : "$rate"},
      },
    },
    {
      $lookup : {
        from : "users",
        localField : "_id",
        foreignField : "_id",
        as : "instructor"
      }
    },
    {
      $unwind : "$instructor"
    },
    {
      $addFields : {
        avatar : {
          $concat : [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$instructor.photo"
          ]
        }
      }
    },
    {
      $project: {
        _id: "$instructor._id",
        first_name: "$instructor.first_name",
        last_name: "$instructor.last_name",
        email: "$instructor.email",
        bio: "$instructor.bio",
        phone: "$instructor.phone",
        gender: "$instructor.gender",
        facebook: "$instructor.facebook",
        twitter: "$instructor.twitter",
        linkedin: "$instructor.linkedin",
        experience: "$instructor.experience",
        createdAt: "$instructor.createdAt",
        updatedAt: "$instructor.updatedAt",
        rate: 1,
        avatar: 1
      }
    },
    {
      $sort : {rate : -1}
    },
    {
      $limit : 4
    }
    
  ])
  
  res.status(200).json({status : SUCCESS , instructors : highestRatedInstructors})
})

module.exports = {
  getInstructors,
  getInstructor,
  getInstructorCourses,
  getInstructorStudents ,
  getInstructorRate ,
  getStudentInfo ,
  getStudentStatistics ,
  getInstructorEarnings ,
  getInstructorStatistics,
  getStudentsPerMonth ,
  getEarningsPerMonth,
  getMostActiveteStudents,
  getHighestEnrolledCourses,
  getHighestRatedInstructors
};