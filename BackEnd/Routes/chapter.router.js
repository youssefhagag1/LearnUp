const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { allowTo } = require("../middleware/allowTo");
const { INSTRUCTOR } = require("../Utils/role");
const {addChapter , updateChapter, deleteChapter, getChapter } = require("../Controllers/chapter.controller");
const router = express.Router();

router.route("/")
        .post(verifyToken , allowTo(INSTRUCTOR) , addChapter)
router.route("/:id")
        .get(verifyToken , allowTo(INSTRUCTOR) , getChapter)
        .patch(verifyToken , allowTo(INSTRUCTOR) ,updateChapter)
        .delete(verifyToken , allowTo(INSTRUCTOR), deleteChapter)

module.exports = router;