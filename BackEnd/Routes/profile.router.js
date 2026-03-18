const express = require("express")
const router = express.Router();
const { getProfile, deletePhoto, deleteBio, updateUserProfile} = require("../Controllers/profile.controller");
const verifyToken = require("../middleware/verifyToken")

const multer = require("multer");
const { userBlogs } = require("../Controllers/blog.controller");

const storage = multer.diskStorage({
        destination : (req , file , cb) => {
                cb(null , "uploads")
        },
        filename : (req , file , cb) => {
                const extension = file.mimetype.split('/')[1];
                const fileName = `user-${Date.now()}.${extension}`;
                cb(null , fileName);
        }
})
const fileFilter = (req , file , cb) => {
        const imageType = file.mimetype.split('/')[0];
        if(imageType === "image"){
                return cb(null , true);
        }else{
                return cb(new Error("file must be image"));
        }
}
const upload = multer({storage , fileFilter})
router.route("/")
        .get(verifyToken , getProfile);
router.patch("/:id" , verifyToken , upload.single("avatar") , updateUserProfile)
router.delete("/:id/avatar" , verifyToken , deletePhoto)
router.delete("/:id/bio" , verifyToken , deleteBio)
router.get("/blogs" , verifyToken , userBlogs)

module.exports = router;