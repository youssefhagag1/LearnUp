const express = require("express");
const router = express.Router();
const {addCourse, deleteCourse, updateCourse, getCourses, getCourse , getCourseChapters} = require("../Controllers/courses.controller");
const verifyToken = require("../middleware/verifyToken");
const { allowTo } = require("../middleware/allowTo");
const { INSTRUCTOR, ADMIN } = require("../Utils/role");
const multer = require("multer");
const storage = multer.diskStorage({
    destination : (req , file , cb) => {
        cb(null , "uploads");
    },
    filename : (req , file , cb) => {
        const extension = file.mimetype.split("/")[1];
        const fileName = `course-${file.fieldname}-${Date.now()}.${extension}`;
        cb(null , fileName);
    }
})
const fileFilter = (req , file , cb) => {
    const type = file.mimetype.split("/")[0];
    if(type === "image" || type === "video"){
        return cb(null , true);
    }else{
        return cb(new Error("file must be image or video"));
    }
}
const upload = multer({storage , fileFilter});

router.route("/")
    .get(getCourses)
    .post(verifyToken , allowTo(INSTRUCTOR) , upload.fields([
        {name : "poster" , maxCount : 1},
        {name : "video" , maxCount : 1}
    ]) ,  addCourse);

router.get("/:id/chapters" , verifyToken , getCourseChapters)
router.route("/:id")
        .get(getCourse)
        .delete(verifyToken ,allowTo(ADMIN, INSTRUCTOR) , deleteCourse)
        .patch(verifyToken ,allowTo(ADMIN, INSTRUCTOR) , upload.fields([
            {name : "poster" , maxCount : 1},
            {name : "video" , maxCount : 1}
        ])  , updateCourse)




module.exports = router;