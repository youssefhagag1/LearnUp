const mongoose = require("mongoose");

const messageSchema = mongoose.Schema({
    chatId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Conversation"
    },
    sender : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    
    content : {
        type : String,
        required : true
    }
} , {timestamps : true});

module.exports = mongoose.model("Message" , messageSchema);