const mongoose = require("mongoose");
const reviweSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId, //userId
        required : true,
        ref : "User"
    },
    course : {
        type : mongoose.Schema.Types.ObjectId, //userId
        required : true,
        ref : "Course"
    },
    rate : {
        type : Number,
        required : true,
        min : [1 , "min rate is 1"],
        max : [5 , "max rate is 5"],
    },
    comment : {
        type : String,
        required : true
    }
} , {timestamps : true})

module.exports = mongoose.model("Review" , reviweSchema)