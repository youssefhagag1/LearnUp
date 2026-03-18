const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const { allowTo } = require("../middleware/allowTo");
const { STUDENT } = require("../Utils/role");
const { addReview , topReviews } = require("../Controllers/review.controller");

router.route("/")
        .post(verifyToken , allowTo(STUDENT) , addReview)
router.route("/top")
        .get(topReviews)

module.exports = router;