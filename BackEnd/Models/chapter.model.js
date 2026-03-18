const mongoose = require("mongoose");

const chapterSchema = mongoose.Schema({
    title : {
        type : String,
        required : true,
        trim : true,
    },
    course : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Course",
        required : true
    },
    order : {
        type : Number,
        required : true
    }
})

module.exports = mongoose.model("Chapter" , chapterSchema);