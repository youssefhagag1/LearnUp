const mongoose = require("mongoose");
const validator = require("validator");

const contactSchema = mongoose.Schema({
    name : {
        type  :String,
        required : true, 
    },
    email : {
        type  :String,
        required : true, 
        validate: [validator.isEmail, "Invalid Email"]
    },
    subject : {
        type  :String,
        required : true, 
    },
    message : {
        type  :String,
        required : true, 
    },
})

module.exports = mongoose.model("Contact" , contactSchema);