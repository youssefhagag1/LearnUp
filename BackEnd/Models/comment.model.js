const mongoose = require("mongoose");

const commentSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    blog : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Blog"
    },
    description : {
        type : String,
        required : true,
    }
} , {timestamps : true});

module.exports = mongoose.model("Comment" , commentSchema);