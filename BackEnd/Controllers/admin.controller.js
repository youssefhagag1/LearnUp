const User = require("../Models/user.model");
const Course = require("../Models/course.model");
const Enrollment = require("../Models/enrollment.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const {SUCCESS , FAIL} = require("../Utils/statusText")

const getOverview = asyncWrapper(async (req , res) => {
    const totalStudents = await User.countDocuments({role : "student"});
    const totalInstructors = await User.countDocuments({role : "instructor"});
    const totalCourses = await Course.countDocuments({status : "published"});
    const totalEarnings = await Enrollment.aggregate([
        {
            $lookup : {
                from : "courses",
                localField : "course",
                foreignField : "_id",
                as : "course"
            },
        },
        {
            $unwind : "$course"
        },
        {
            $group: {
                _id : null,
                total : {$sum : "$course.price"}
            }
        },
        {
            $project : {
                _id : 0,
                total : 1
            }
        }

    ]);
    res.status(200).json({status : SUCCESS , overview : {
        totalCourses,
        totalEarnings: totalEarnings[0]?.total || 0,
        totalInstructors,
        totalStudents
    }})
})

const getUsersPerMonth = asyncWrapper(async (req , res) => {
    const usersPerMonth = await User.aggregate([
        {
            $group : {
                _id : {$month : "$createdAt"},
                users : {$sum : 1}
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
            $project : {_id : 0}
        }
    ])
    res.status(200).json({status : SUCCESS , usersPerMonth})
})

const getStudentsPerMonth = asyncWrapper(async(req , res) => {
    const studentsPerMonth = await Enrollment.aggregate([
  {
    $group: {
      _id: {
        month: { $month: "$enrolledAt" },
        student: "$student"
      }
    }
  },
  {
    $group: {
      _id: "$_id.month",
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
    $project: { _id: 0 }
  }
])
    res.status(200).json({status : SUCCESS , studentsPerMonth})
})

const getInstructorsPerMonth = asyncWrapper(async(req , res) => {
    const instructorsPerMonth = await User.aggregate([
        {
            $match : {role : "instructor"}
        },
        {
            $group : {
                _id : {$month : "$createdAt"},
                instructors : {$sum : 1}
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
            $project : {
                _id : 0
            }
        }
    ])
    res.status(200).json({status : SUCCESS , instructorsPerMonth })
})

const getEnrollmentsPerMonth = asyncWrapper(async (req, res) => {
  const enrollmentsPerMonth = await Enrollment.aggregate([
    {
      $group: {
        _id: {
          month: { $month: "$enrolledAt" }
        },
        enrollments: { $sum: 1 }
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
            { $subtract: ["$_id.month", 1] }
          ]
        }
      }
    },
    {
      $project: {
        _id: 0,
        month: 1,
        enrollments: 1

      }
    }
  ]);

  res.status(200).json({ status: SUCCESS, enrollmentsPerMonth });
});

const getCoursesStatusDistribution = asyncWrapper(async (req, res) => {
    const coursesStatusDistribution = await Course.aggregate([
        {
            $group : {
                _id : "$status",
                count : {$sum : 1}
            }
        },
        {
            $project : {
                _id : 0
                ,status : "$_id",
                count : 1
            }
        }
    ])
    res.status(200).json({status : SUCCESS , coursesStatusDistribution})
})

const getUsersGenderDistribution = asyncWrapper(async (req, res) => {
    const usersGenderDistribution = await User.aggregate([
        {
            $group: {
                _id: "$gender",
                count: { $sum: 1 }
            }
        },
        {
            $project: {
                _id: 0,
                gender: "$_id",
                count: 1
            }
        }
    ]);
    res.status(200).json({ status: SUCCESS, usersGenderDistribution });
});

const getCoursesLevelDistribution = asyncWrapper(async (req, res) => {
    const coursesLevelDistribution = await Course.aggregate([
        {
            $group: {
                _id: "$level",
                count: { $sum: 1 }
            }
        },
        {
            $project: {
                _id: 0,
                level: "$_id",
                count: 1
            }
        }
    ]);
    res.status(200).json({ status: SUCCESS, coursesLevelDistribution });
});

const getCoursesCategoryDistribution = asyncWrapper(async (req, res) => {
    const coursesCategoryDistribution = await Course.aggregate([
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
    res.status(200).json({ status: SUCCESS, coursesCategoryDistribution });
});

const getLatestStudents = asyncWrapper(async (req , res , next) => {
    const latestStudents = await User.find({role : "student"}).sort("enrolledAt").limit(5);
    res.status(200).json({status : SUCCESS , latestStudents})
})

const getDashboardAnalytics = asyncWrapper(async (req, res) => {
    const [
        totalStudents,
        totalInstructors,
        totalCourses,
        totalEarnings,
        usersPerMonth,
        studentsPerMonth,
        instructorsPerMonth,
        enrollmentsPerMonth,
        coursesStatusDistribution,
        usersGenderDistribution,
        coursesLevelDistribution,
        coursesCategoryDistribution,
        latestStudents,
    ] = await Promise.all([
        User.countDocuments({ role: "student" }),
        User.countDocuments({ role: "instructor" }),
        Course.countDocuments({ status: "published" }),
        Enrollment.aggregate([
            {
                $lookup: {
                    from: "courses",
                    localField: "course",
                    foreignField: "_id",
                    as: "course",
                },
            },
            {
                $unwind: "$course",
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$course.price" },
                },
            },
            {
                $project: {
                    _id: 0,
                    total: 1,
                },
            },
        ]),
        User.aggregate([
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    users: { $sum: 1 },
                },
            },
            {
                $addFields: {
                    month: {
                        $arrayElemAt: [
                            [
                                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
                            ],
                            { $subtract: ["$_id", 1] },
                        ],
                    },
                },
            },
            {
                $project: { _id: 0 },
            },
        ]),
        Enrollment.aggregate([
            {
                $group: {
                    _id: {
                        month: { $month: "$enrolledAt" },
                        student: "$student",
                    },
                },
            },
            {
                $group: {
                    _id: "$_id.month",
                    students: { $sum: 1 },
                },
            },
            {
                $addFields: {
                    month: {
                        $arrayElemAt: [
                            [
                                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
                            ],
                            { $subtract: ["$_id", 1] },
                        ],
                    },
                },
            },
            {
                $project: { _id: 0 },
            },
        ]),
        User.aggregate([
            {
                $match: { role: "instructor" },
            },
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    instructors: { $sum: 1 },
                },
            },
            {
                $addFields: {
                    month: {
                        $arrayElemAt: [
                            [
                                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
                            ],
                            { $subtract: ["$_id", 1] },
                        ],
                    },
                },
            },
            {
                $project: { _id: 0 },
            },
        ]),
        Enrollment.aggregate([
            {
                $group: {
                    _id: {
                        month: { $month: "$enrolledAt" },
                    },
                    enrollments: { $sum: 1 },
                },
            },
            {
                $addFields: {
                    month: {
                        $arrayElemAt: [
                            [
                                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
                            ],
                            { $subtract: ["$_id.month", 1] },
                        ],
                    },
                },
            },
            {
                $project: {
                    _id: 0,
                    month: 1,
                    enrollments: 1,
                },
            },
        ]),
        Course.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    status: "$_id",
                    count: 1,
                },
            },
        ]),
        User.aggregate([
            {
                $group: {
                    _id: "$gender",
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    gender: "$_id",
                    count: 1,
                },
            },
        ]),
        Course.aggregate([
            {
                $group: {
                    _id: "$level",
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    level: "$_id",
                    count: 1,
                },
            },
        ]),
        Course.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    category: "$_id",
                    count: 1,
                },
            },
        ]),
        User.find({ role: "student" }).sort("enrolledAt").limit(4),
    ]);

    res.status(200).json({
        status: SUCCESS,
        overview: {
            totalCourses,
            totalEarnings: totalEarnings[0]?.total || 0,
            totalInstructors,
            totalStudents,
        },
        usersPerMonth,
        studentsPerMonth,
        instructorsPerMonth,
        enrollmentsPerMonth,
        coursesStatusDistribution,
        usersGenderDistribution,
        coursesLevelDistribution,
        coursesCategoryDistribution,
        latestStudents,
    });
});


const getUsers = asyncWrapper(async (req , res) => {
    const role = req.query.role;
    const page = +req.query.page || 1;
    const limit = +req.query.limit || 9;
    const skip = (page - 1) * limit;
    const search = req.query.search;

    const filter = {role};

    const totalUsers = await User.countDocuments(filter);
    if(search){
        filter.$or = [
            { first_name: { $regex: search, $options: "i" } },
            { last_name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { bio: { $regex: search, $options: "i" } },
            { phone: { $regex: search, $options: "i" } },
        ];
    }

    const users = await User
        .find(filter, { password: 0, __v: 0 })
        .limit(limit)
        .skip(skip);

    res.status(200).json({
        status: SUCCESS,
        data : {
            users,
            totalUsers,
            totalPages : Math.ceil(totalUsers / limit)
        }
    });
});


const getInstructorsEarnings = asyncWrapper(async (req, res) => {
  const page = +req.query.page || 1;
  const limit = +req.query.limit || 9;
  const skip = (page - 1) * limit;
  const search = req.query.search || "";

  const filter = search
    ? {
        $or: [
          { "instructor.full_name": { $regex: search, $options: "i" } },
          { "instructor.email": { $regex: search, $options: "i" } }
        ]
      }
    : {};

  const earnings = await Enrollment.aggregate([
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
        _id: "$course.instructor",
        amount: { $sum: "$course.price" },

      }
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "instructor"
      }
    },
    {
      $unwind: "$instructor"
    },
    {
      $addFields: {
        full_name: {
          $concat: ["$instructor.first_name", " ", "$instructor.last_name"]
        },
        avatar: {
          $concat: [
            process.env.BASE_URL || "http://localhost:3000",
            "/uploads/",
            "$instructor.photo"
          ]
        }
      }
    },
    {
      $match: filter
    },
    {
      $project: {
        _id: 0,
        instructor: {
          _id: "$instructor._id",
          full_name: "$full_name",
          email: "$instructor.email",
          avatar: "$avatar",
          createdAt: "$instructor.createdAt"
        },
        amount: 1
      }
    },
    {
      $group: {
        _id: null,
        totalEarnings: { $sum: "$amount" },
        total: { $sum: 1 },
        earnings: {
          $push: {
            instructor: "$instructor",
            amount: "$amount"
          }
        }
      }
    },
    {
        $skip: skip
     },
     {
        $limit: limit
    },
   {
  $project: {
    _id: 0,
    totalPages: {
      $ceil: {
        $divide: ["$total", limit]
      }
    },
    totalEarnings: 1,
    earnings: 1
  }
}
  ]);

  res.status(200).json({
    status: SUCCESS,
    data: earnings[0] || { totalEarnings: 0, earnings: [] }
  });
});

module.exports = {
        getOverview,
        getUsersPerMonth,
        getStudentsPerMonth,
        getInstructorsPerMonth,
        getEnrollmentsPerMonth,
        getCoursesStatusDistribution,
        getUsersGenderDistribution,
        getCoursesLevelDistribution,
        getCoursesCategoryDistribution,
        getLatestStudents,
        getDashboardAnalytics,
        getUsers,
        getInstructorsEarnings
}