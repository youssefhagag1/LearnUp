const express = require("express");
const router = express.Router();
const multer  = require('multer');
const { addBlog , getBlog , getBlogs, updateBlog , removeBlog, trendingBlogs } = require("../Controllers/blog.controller");
const verifyToken = require("../middleware/verifyToken");
const { addComment } = require("../Controllers/comment.controller");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename : (req , file , cb) => {
        const extension = file.mimetype.split("/")[1];
        const fileName = `blog-${file.fieldname}-${Date.now()}.${extension}`;
        cb(null , fileName);
    }
})

const fileFilter = (req , file , cb) => {
    const type = file.mimetype.split("/")[0];
    if(type === "image"){
        return cb(null , true);
    }else{
        return cb(new Error("file must be image"));
    }
}

const upload = multer({storage , fileFilter});


router.route("/")
        .get(getBlogs)
        .post(verifyToken , upload.single("photo") , addBlog)
router.route("/trending")
        .get(trendingBlogs)

router.route("/:id")
        .get(verifyToken ,getBlog)
        .patch(verifyToken , upload.single("photo") , updateBlog)
        .delete(verifyToken , removeBlog)
router.route("/:id/comment")
        .post(verifyToken, addComment)
        

module.exports = router;