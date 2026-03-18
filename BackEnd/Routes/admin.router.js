const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const {allowTo} = require("../middleware/allowTo");
const {ADMIN} = require("../Utils/role");
const {
    getOverview,
    getUsersPerMonth,
    getStudentsPerMonth,
    getInstructorsPerMonth,
    getEnrollmentsPerMonth,
    getCoursesStatusDistribution,
    getUsersGenderDistribution,
    getCoursesLevelDistribution,
    getCoursesCategoryDistribution,
    getDashboardAnalytics,
    getLatestStudents,
    getUsers,
    getInstructorsEarnings
} = require("../Controllers/admin.controller")
router.get("/dashboard-analytics" , verifyToken , allowTo(ADMIN) , getDashboardAnalytics)
router.get("/overview" , verifyToken , allowTo(ADMIN) , getOverview)
router.get("/users-per-month" , verifyToken , allowTo(ADMIN) , getUsersPerMonth)
router.get("/students-per-month" , verifyToken , allowTo(ADMIN) , getStudentsPerMonth)
router.get("/instructors-per-month" , verifyToken , allowTo(ADMIN) , getInstructorsPerMonth)
router.get("/enrollments-per-month" , verifyToken , allowTo(ADMIN) , getEnrollmentsPerMonth)
router.get("/courses-status-distribution" , verifyToken , allowTo(ADMIN) , getCoursesStatusDistribution)
router.get("/users-gender-distribution" , verifyToken , allowTo(ADMIN) , getUsersGenderDistribution)
router.get("/courses-level-distribution" , verifyToken , allowTo(ADMIN) , getCoursesLevelDistribution)
router.get("/courses-category-distribution" , verifyToken , allowTo(ADMIN) , getCoursesCategoryDistribution)
router.get("/students/latest" , verifyToken , allowTo(ADMIN) , getLatestStudents)
router.get("/users" , verifyToken , allowTo(ADMIN) , getUsers)
router.get("/earnings" , verifyToken , allowTo(ADMIN) , getInstructorsEarnings)

module.exports = router;