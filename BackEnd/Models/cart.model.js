const mongoose = require("mongoose");

const cartSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    courses : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Course",
        }
    ] 
} , {timestamps : true})

module.exports = mongoose.model("Cart" , cartSchema);