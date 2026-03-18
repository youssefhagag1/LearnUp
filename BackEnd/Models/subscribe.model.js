const mongoose = require("mongoose");
const validator = require("validator");

const subscribeSchema = mongoose.Schema({
    email : {
        type : String,
        required : true,
        validate: [validator.isEmail, "Invalid Email"]
    }
},{ timestamps: true })

module.exports = mongoose.model("Subscribe" , subscribeSchema);