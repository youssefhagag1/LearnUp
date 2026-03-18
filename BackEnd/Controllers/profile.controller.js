const User = require("../Models/user.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const {deleteFile} = require("../Utils/deleteFile")
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");

const getProfile = asyncWrapper(async (req, res , next) => {
    const id = req.user.id;
    const user = await User.findById(id);
    if (!user) {
        const error = new AppError("User Not Found", 404 , FAIL );
        return next(error);
    }
    res.status(200).json({status : SUCCESS,  user});
})

const updateUserProfile = asyncWrapper(async (req, res , next) => {
    const id = req.params.id;

    if (id !== req.user.id) {
        const error = new AppError("Forbidden", 403 , FAIL );
        return next(error);
    }

    const { first_name, last_name, phone, bio , experience , facebook , twitter , linkedin} = req.body;
    const updateFields = {};

    if (first_name) updateFields.first_name = first_name;
    if (last_name) updateFields.last_name = last_name;
    if (phone) updateFields.phone = phone;
    if (bio) updateFields.bio = bio;
    if(experience) updateFields.experience = experience;
    if(facebook) updateFields.facebook = facebook;
    if(twitter) updateFields.twitter = twitter;
    if(linkedin) updateFields.linkedin = linkedin;

    if (req.file?.filename) {
        const user = await User.findById(id);
        if (!user) {
            const error = new AppError("User Not Found", 404 , FAIL );
            return next(error);
        }

        if (user.photo !== "default.png") {
            deleteFile("uploads", user.photo);
        }

        updateFields.photo = req.file.filename;
    }

    if (Object.keys(updateFields).length === 0) {
        const error = new AppError("must send at least one field to update", 400 , FAIL );
        return next(error);
    }

    const updatedUser = await User.findByIdAndUpdate(
        id,
        { $set: updateFields },
        { new: true }
    );

    if (!updatedUser) {
        const error = new AppError("User Not Found", 404 , FAIL );
        return next(error);
    }

    res.status(200).json({
        status: SUCCESS,
        user: updatedUser 
    });
})


const deletePhoto = asyncWrapper(async (req , res , next) =>{
    const id = req.params.id;
    if(id !== req.user.id){
        const error = new AppError("Forbidden", 403, FAIL );
        return next(error);
    }
    let user = await User.findById(id);
    if(!user){
        const error = new AppError("User Not Found", 404 , FAIL );
        return next(error);
    }
    let avatar = user.photo;
    if(avatar !== "default.png"){
        deleteFile("uploads" , avatar);
       user = await User.findByIdAndUpdate(id , {$set : {photo : "default.png"}} , {new : true});
    }else{
        const error = new AppError("Avatar alredy deleted", 404, FAIL );
        return next(error);
    }
    res.status(200).json({status : SUCCESS, user})
})


const deleteBio = asyncWrapper( async (req , res) => {
    const id = req.params.id;
    if(id !== req.user.id){
        const error = new AppError("Forbidden", 403, FAIL );
        return next(error);
    }
    const user = await User.findByIdAndUpdate(id , {$unset : {bio : ""}} , {new : true});
    if(!user){
        const error = new AppError("User Not Found", 404 , FAIL );
        return next(error);
    }
    res.status(200).json({status : SUCCESS, data : null});
})

module.exports = { getProfile, updateUserProfile , deletePhoto, deleteBio};

