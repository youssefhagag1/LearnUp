const getCourses = asyncWrapper(async (req, res) => {
  const limit = Number(req.query.limit) || 9;
  const page = Number(req.query.page) || 1;
  const category = req.query.category || "";
  const priceQuery = req.query.price || "all";
  const rate = Number(req.query.rate);
  const level = req.query.level === "all" ? "" : req.query.level;
  const courseOrInstructor = req.query.search;
  const skip = (page - 1) * limit;
  const filter = {};
  
  if(category) filter.category = category;
  if(rate) filter.rate = {$lte : rate };
  if(level) filter.level = level;
  
  if (courseOrInstructor) {
    filter.$or = [
      { title: { $regex: courseOrInstructor, $options: "i" } },
    ];
  }
  if (priceQuery.toLowerCase() === "paid") {
    filter.price = { $gt: 0 };
  } else if (priceQuery.toLowerCase() === "free") {
    filter.price = 0;
  }

  const totalCourses = await Course.countDocuments(filter);

  const courses = await Course.find(filter)
    .skip(skip)
    .limit(limit)
    .populate("instructor");

  // Count lectures
  const fullCourses = [];
  for (let course of courses) {
    let numLectures = 0;
    const chapters = await Chapter.find({ course: course._id }).sort("order");
    for (let chapter of chapters) {
      const lecturesLength = await Lecture.countDocuments({ chapter: chapter._id });
      numLectures += lecturesLength;
    }
    fullCourses.push({ ...course.toObject(), numLectures });
  }

  res.status(200).json({
    status: "success",
    results: courses.length,
    total: totalCourses,
    currentPage: page,
    totalPages: Math.ceil(totalCourses / limit),
    courses: fullCourses,
  });
});