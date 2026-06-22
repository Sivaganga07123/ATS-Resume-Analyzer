const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
    fileName: String,
    score: Number,
    skillsFound: [String],
    missingSkills: [String],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Resume", ResumeSchema);