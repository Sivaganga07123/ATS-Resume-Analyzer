const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const mongoose = require("mongoose");
const Resume = require("./models/Resume");
const app = express();
mongoose.connect(
  "mongodb://127.0.0.1:27017/resume-analyzer"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(cors());
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Test Route
app.get("/", (req, res) => {
    res.send("Resume Analyzer Backend Running");
});

// Resume Analysis Route
app.post("/analyze", upload.single("resume"), async (req, res) => {

    if (!req.file) {
        return res.status(400).send("No file uploaded");
    }

    try {

        const pdfData = await pdfParse(req.file.buffer);

        const resumeText = pdfData.text.toLowerCase();

        const requiredSkills = [
            "java",
            "python",
            "react",
            "node.js",
            "mongodb",
            "git",
            "html",
            "css",
            "javascript"
        ];

        const skillsFound = [];
        const missingSkills = [];

        requiredSkills.forEach(skill => {

            if (resumeText.includes(skill)) {
                skillsFound.push(skill);
            } else {
                missingSkills.push(skill);
            }

        });

        const score = Math.round(
            (skillsFound.length / requiredSkills.length) * 100
        );
await Resume.create({
    fileName: req.file.originalname,
    score,
    skillsFound,
    missingSkills
});
        res.json({
            fileName: req.file.originalname,
            score,
            skillsFound,
            missingSkills
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error reading PDF"
        });
    }
});
app.get("/history", async (req, res) => {

    const resumes = await Resume.find();

    res.json(resumes);

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});