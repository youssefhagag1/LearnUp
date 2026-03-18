const express = require("express");
const { getCategories, getCategory } = require("../Controllers/category.controller");
const router = express.Router();

router.get("/" , getCategories);
router.get("/:category" , getCategory)

module.exports = router