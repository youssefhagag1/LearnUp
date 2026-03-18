const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { updateComment, deleteComment } = require("../Controllers/comment.controller");
const router = express.Router();

router.route("/:id")
        .patch(verifyToken , updateComment)
        .delete(verifyToken , deleteComment)


module.exports = router;