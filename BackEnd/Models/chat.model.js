const mongoose = require("mongoose");

const chatSchema = mongoose.Schema({
    student : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    admin : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
} , {timestamps : true});

module.exports = mongoose.model("Chat" , chatSchema);