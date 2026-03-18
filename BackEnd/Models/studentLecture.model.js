const mongoose = require("mongoose");

const studentLectureSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    lecture: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lecture",
        required: true
    },
    isWatched: {
        type: Boolean,
        default: false
    },
    watchedAt: {
        type: Date
    }
});

module.exports = mongoose.model("StudentLecture", studentLectureSchema);
