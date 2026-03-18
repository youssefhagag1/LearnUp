const mongoose = require("mongoose");

const lectureSchema = mongoose.Schema({
    title : {
        type : String,
        required : true,
        trim : true,
    },
    video : {
        type : String,
        required : true
    },
    chapter : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Chapter",
        required : true
    },
    order : {
        type : Number,
        required : true
    }
} , {
    toObject : {
        virtuals : true
    }
})

lectureSchema.virtual("url").get(function() {
    const baseURL = process.env.BASE_URL || "http://localhost:3000";
    return `${baseURL}/uploads/${this.video}`;
})

lectureSchema.set("toJSON" , {
    versionKey : false,
    virtuals : true,
    transform : (_ , ret) => {
        delete ret._id;
        delete ret.video;
    }
})

module.exports = mongoose.model("Lecture" , lectureSchema);