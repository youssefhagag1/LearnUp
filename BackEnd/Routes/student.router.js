const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { studentWatchLecture , studentCourses , studentCourse ,studentInfo } = require("../Controllers/student.controller");

const router = express.Router();

router.get("/courses" , verifyToken , studentCourses);
router.get("/courses/:id" , verifyToken , studentCourse);
router.get("/info/:id" , verifyToken , studentInfo);
router.post("/watch/:id" , verifyToken , studentWatchLecture)


module.exports = router;