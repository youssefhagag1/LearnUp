const express = require("express");
const router = express.Router();
const { ADMIN } = require("../Utils/role");
const {allowTo} = require("../middleware/allowTo");
const {
        getInstructors,
        getInstructor ,
        getInstructorCourses ,
        getInstructorStudents,
        getStudentInfo ,
        getInstructorRate,
        getStudentStatistics ,
        getInstructorEarnings,
        getInstructorStatistics,
        getStudentsPerMonth,
        getEarningsPerMonth,
        getMostActiveteStudents,
        getHighestEnrolledCourses,
        getHighestRatedInstructors
    } = require("../Controllers/instructor.controller")
const verifyToken = require("../middleware/verifyToken");

router.get("/" ,verifyToken , allowTo(ADMIN) , getInstructors);
router.get("/highest-rated"  , getHighestRatedInstructors);
router.get("/courses" , verifyToken , getInstructorCourses);
router.get("/courses/highest-enrolled" , verifyToken , getHighestEnrolledCourses);
router.get("/statistics" , verifyToken , getInstructorStatistics);
router.get("/students/statistics" , verifyToken , getStudentStatistics)
router.get("/students/per-month" , verifyToken , getStudentsPerMonth)
router.get("/earnings" , verifyToken , getInstructorEarnings)
router.get("/earnings/per-month" , verifyToken , getEarningsPerMonth)
router.get("/students" , verifyToken , getInstructorStudents)
router.get("/students/most-active" , verifyToken , getMostActiveteStudents)
router.get("/students/:id" , verifyToken , getStudentInfo)
router.get("/:id/rate" , verifyToken , getInstructorRate)
router.get("/:id"  , getInstructor);

module.exports = router