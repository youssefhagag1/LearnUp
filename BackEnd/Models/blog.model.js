const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
    quote : {
        type : String,
        required : true,
    },
    estimatedReadingTime : {
        type : Number,
        required : true
    },
    photo : {
        type : String
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    views : {
        type : Number,
        default : 0
    } 
} , 
{
    timestamps : true , 
    toObject : { virtuals : true },
    toJSON : { virtuals : true }
}
);

blogSchema.virtual("url").get(function(){
    const baseURL = process.env.BASE_URL || "http://localhost:3000";
    return `${baseURL}/uploads/${this.photo}`;
})

blogSchema.set("toJSON" , {
    virtuals : true,
    versionKey : false,
    transform : (_ , ret) => {
        delete ret._id;
        delete ret.photo;
    }
})

module.exports = mongoose.model("Blog" , blogSchema)