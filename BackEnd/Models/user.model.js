const mongoose = require("mongoose");
const validator = require("validator");
const { ADMIN, STUDENT, INSTRUCTOR } = require("../Utils/role");

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        trim: true,
        required: true,
        minLength: 2,
        maxLength: 12,
    },
    last_name: {
        type: String,
        trim: true,
        required: true,
        minLength: 2,
        maxLength: 12,
    },
    phone: {
        type: String,
        required: true,
        validate: {
            validator: v => /^01[0-9]{9}$/.test(v),
            message: props => `${props.value} is not a valid Egyptian number`
        }
    },
    bio : {
        type : String
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, "Invalid Email"]
    },
    password: {
        type: String,
        required: true,
        
    },
    provider: {
    type: String,
    enum: ["local", "google"],
    default: "local"
    },
    role: {
        type: String,
        enum: [ADMIN, STUDENT, INSTRUCTOR],
        default: STUDENT
    },

    photo: {
        type: String,
        default: "default.png",
    },
    gender : {
        type : String,
        enum : ["male" , "female"],
        required : true
    },

    twoFactorEnabled: {
        type: Boolean,
        default: false
    },
    twoFactorSecret: {
        type: String
    },
    facebook : {
        type : String,
    },
    twitter : {
        type : String,
    },
    linkedin : {
        type : String,
    },
    experience : {
        type : Number
    }

}, {
    timestamps: true,
    toObject: { virtuals: true }
});

userSchema.virtual("avatar").get(function () {
    const baseURL = process.env.BASE_URL || "http://localhost:3000";
    return `${baseURL}/uploads/${this.photo}`;
});
userSchema.virtual("full_name").get(function() {
    return `${this.first_name} ${this.last_name}`
})
userSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id; 
    delete ret.photo;  
    delete ret.password;
    delete ret.twoFactorSecret;
    return ret;
  }
});


module.exports = mongoose.model("User", userSchema);
