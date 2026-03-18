const mongoose = require("mongoose");
const {BEGINNER , INTERMEDIATE , PRO} = require("../Utils/levels")
const courseSchema = new mongoose.Schema({
    title : {
        type : String , 
        required : true,
        trim : true,
    },
    numLectures : {
        type : Number,
        default : 0
    },
    category : {
        type : String , 
        required : true,
        trim : true,
    },
    price : {
        type : Number,
        required:true,
    },
    off : {
        type : Number,
        default : 0,
    },
    level : {
        type : String,
        enum : [BEGINNER , INTERMEDIATE , PRO],
        required : true,
    },
    duration : {
        type : String,
        required : true 
    },
    description : {
        type : String,
        required : true,
        minLength : [30 , "course description between 30 to 400 word and (30 , 400) inclusive "],
        maxLength : [400 , "course description between 30 to 400 word and (30 , 400) inclusive"]
    },
    rate : {
        type : Number,
        default : 0
    },
    overview: {
        type : Array,
        of : String,
        required : true
    },
    whoShouldEnroll : {
        type : Array , 
        of : String,
        required : true
    },
    features: {
        type : Array,
        of : String,
        required : true
    },
    intro : {
        type : {
            poster : {
                type : String,
                required : true
            },
            video : {
                type : String,
                required : true
            }
        },

    },
    status : {
        type : String,
        default : "draft"
    },
    instructor : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
} , {
    timestamps : true,
    toObject : {
        virtuals : true
    }
})

courseSchema.virtual("introduction").get(function(){
    const baseURL = process.env.BASE_URL || "http://localhost:3000";
    if(!this.intro) return;
    const introduction = {
        poster : `${baseURL}/uploads/${this.intro.poster}`,
        video : `${baseURL}/uploads/${this.intro.video}`
    }
    return introduction;
})
courseSchema.set("toJSON" , {
    virtuals : true,
    versionKey : false,
    transform : (_ , ret) => {
        delete ret._id;
        delete ret.intro;
    }

})
module.exports = mongoose.model("Course" , courseSchema)