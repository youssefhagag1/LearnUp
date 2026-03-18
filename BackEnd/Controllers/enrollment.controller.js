const asyncWrapper = require("../middleware/asyncWrapper");
const Enrollment = require("../Models/enrollment.model");
const AppError = require("../Utils/appError");
const { SUCCESS, FAIL } = require("../Utils/statusText");
const isEnroll = asyncWrapper(async (req , res , next) => {
    const exist = await Enrollment.findOne({student : req.user.id , course : req.params.id});
    if(!exist){
        return res.json({status : SUCCESS , enrolled : false})
    }
     res.json({status : SUCCESS , enrolled : true})
});


const enrollFree = asyncWrapper(async (req , res , next) => {
    const userId = req.user.id;
    const courseId = req.body.id;
    const exist = await Enrollment.findOne({student :userId, course : courseId});
    if(exist){
        const error = new AppError("User Already Enrolled", 409, FAIL);
        return next(error);
    } 
    const enroll = new Enrollment({
        student : userId,
        course : courseId
    })
    await enroll.save();
    res.status(201).json({status : SUCCESS , enrolled : true})
})

module.exports = {isEnroll , enrollFree}