const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { allowTo } = require("../middleware/allowTo");
const { STUDENT } = require("../Utils/role");
const { checkout, confirm_enroll } = require("../Controllers/payment.controller");
const router = express.Router();

router.post("/checkout" ,verifyToken , allowTo(STUDENT) , checkout);
router.post("/confirm" ,verifyToken , allowTo(STUDENT) , confirm_enroll);

module.exports = router;