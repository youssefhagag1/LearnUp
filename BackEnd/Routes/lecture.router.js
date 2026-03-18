const express = require("express");
const multer = require("multer");
const verifyToken = require("../middleware/verifyToken");
const { allowTo } = require("../middleware/allowTo");
const { INSTRUCTOR } = require("../Utils/role");
const { addLecture , updateLecture, deleteLecture } = require("../Controllers/lecture.controller");
const router = express.Router();

const storage = multer.diskStorage({
    destination : (req , file , cb) => {
        cb(null , 'uploads');
    },
    filename : (req , file , cb) => {
        const extension = file.mimetype.split("/")[1];
        const fileName = `lecture-${Date.now()}.${extension}`;
        cb(null , fileName);
    }
})
const fileFilter = (req , file , cb) => {
    const type = file.mimetype.split("/")[0];
    if(type === "video"){
        return cb(null , true);
    }else{
        return cb(new Error("File Must Be Vedio"));
    }
}
const uploads = multer({storage , fileFilter})
router.post("/" , verifyToken , allowTo(INSTRUCTOR),uploads.single("video")  , addLecture);
router.route("/:id")
        .patch(verifyToken , uploads.single("video") , updateLecture)
        .delete(verifyToken , deleteLecture);


module.exports = router;