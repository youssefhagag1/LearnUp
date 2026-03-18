const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { isEnroll , enrollFree } = require("../Controllers/enrollment.controller");
const router = express.Router();
router.get("/:id" , verifyToken , isEnroll);
router.post("/free" , verifyToken , enrollFree)

module.exports = router;