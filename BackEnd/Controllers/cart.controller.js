const asyncWrapper = require("../middleware/asyncWrapper");
const Cart = require("../Models/cart.model");
const AppError = require("../Utils/appError");
const { SUCCESS, FAIL } = require("../Utils/statusText");

const getCart = asyncWrapper( async (req , res , next) => {
    const userId = req.user.id;
    const cart = await Cart.findOne({user : userId}).populate("courses");
    if(!cart) {
        const error = new AppError("Cart Not Found" , 404 , FAIL);
        return next(error);
    }
    res.json({status : SUCCESS , cart})
});

const addToCart = asyncWrapper(async (req , res , next) => {
    const id = req.user.id;
    const courseId = req.body.courseId; 
    const updatedCart = await Cart.findOneAndUpdate({user : id} , {$push : {courses : courseId}} , {new : true }).populate("courses");
    if(!updatedCart){
        const error = new AppError("Cart Not Found" , 404 , FAIL);
        return next(error);
    }
    res.status(201).json({status : SUCCESS , cart : updatedCart});
});
const clearCart = asyncWrapper(async (req , res , next) => {
    const id = req.user.id;
    const cart = await Cart.findOneAndUpdate({user : id}  , {$set : {courses : []}} , {new : true});
    if(!cart){
        const error = new AppError("Cart Not Found" , 404 , FAIL);
        return next(error);
    }
    res.status(200).json({status : SUCCESS , cart})
})

const removeCourse = asyncWrapper(async (req , res , next) => {
    const id = req.user.id;
    const courseId = req.body.courseId;
    const cart = await Cart.findOneAndUpdate({user : id}  , {$pull : {courses : courseId}} , {new : true});
    if(!cart){
        const error = new AppError("Cart Not Found" , 404 , FAIL);
        return next(error);
    }
    res.status(200).json({status : SUCCESS , cart});
})

module.exports = {getCart , addToCart , clearCart , removeCourse};