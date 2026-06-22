import axios from "axios";
import { useState } from "react";

function App() {

  const [fileName, setFileName] = useState("");
  const [score, setScore] = useState(0);
  const [skillsFound, setSkillsFound] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);

  const getScoreColor = () => {
    if (score >= 80) return "success";
    if (score >= 60) return "warning";
    return "danger";
  };

  const analyzeResume = async (event) => {

    const file = event.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const formData = new FormData();
    formData.append("resume", file);

    try {

      const response = await axios.post(
        "http://localhost:5000/analyze",
        formData
      );

      setScore(response.data.score);
      setSkillsFound(response.data.skillsFound);
      setMissingSkills(response.data.missingSkills);

    } catch (error) {

      console.log(error);
      alert("Error uploading resume");

    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center mb-4">
          AI Resume Analyzer
        </h1>

        <div className="mb-4">

          <input
            type="file"
            accept=".pdf"
            className="form-control"
            onChange={analyzeResume}
          />

        </div>

        <div className="card p-3 mb-3">

          <h4>Selected Resume</h4>

          <p>
            {fileName || "No file selected"}
          </p>

        </div>

        <div className="card shadow-sm p-4">

          <h3 className="text-center mb-4">
            ATS Analysis Report
          </h3>

          <div className="text-center mb-4">

            <div
              className={`badge bg-${getScoreColor()} fs-3 p-3`}
            >
              ATS Score: {score}%
            </div>

          </div>

          <div
            className="progress mb-4"
            style={{ height: "30px" }}
          >

            <div
              className={`progress-bar bg-${getScoreColor()}`}
              role="progressbar"
              style={{ width: `${score}%` }}
            >
              {score}%
            </div>

          </div>

          <h5>✅ Skills Found</h5>

          <div className="mb-3">

            {skillsFound.length === 0 ? (
              <p>No skills detected yet</p>
            ) : (
              skillsFound.map((skill, index) => (
                <span
                  key={index}
                  className="badge bg-success me-2 mb-2"
                >
                  {skill}
                </span>
              ))
            )}

          </div>

          <h5>❌ Missing Skills</h5>

          <div>

            {missingSkills.length === 0 ? (
              <p>No missing skills</p>
            ) : (
              missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="badge bg-danger me-2 mb-2"
                >
                  {skill}
                </span>
              ))
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;