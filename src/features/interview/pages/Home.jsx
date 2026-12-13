import React, { useRef, useState } from "react";
import "../style/home.scss";
import { MdWork } from "react-icons/md";
import { IoPersonSharp } from "react-icons/io5";
import { FiUploadCloud } from "react-icons/fi";
import { FaBahai } from "react-icons/fa";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";
const Home = () => {
  const { loading, generateReport, reports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();
  // console.log("resumeInputRef.current:", resumeInputRef.current);
  const [resumeFile, setResumeFile] = useState(null);
  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      resumeFile,
      jobDescription,
      selfDescription,
    });
    navigate(`/interview/${data._id}`);
    setJobDescription("");
    setSelfDescription("");
    resumeInputRef.current.value = null;
  };

  if (loading) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    );
  }

  const isFormInvalid = !resumeFile || !jobDescription.trim();

  const formatDate = (date) => {
    return new Date(date)
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .replace(",", "");
  };

  // console.log(formatDate("2026-12-13T10:06:10.971Z"));
  // 13 Dec 2026
  return (
    <div className="home-page">
      {/* Page Header */}
      <header className="page-header">
        <h1>
          Create Your Custom <span className="highlight">Interview Plan</span>
        </h1>
        <p>
          Let AI analyze the job requirements and your unique profile to build a
          winning strategy.
        </p>
      </header>

      {/* Main Card */}
      <div className="interview-card">
        <div className="interview-card__body">
          {/* Left Panel - Job Description */}
          <div className="panel panel--left">
            <div className="panel__header">
              <MdWork fontSize="1.25rem" color="#ff2d78" />
              <h2>Target Job Description</h2>
              <span className="badge badge--required">Required</span>
            </div>
            <textarea
              onChange={(e) => {
                setJobDescription(e.target.value);
              }}
              className="panel__textarea"
              placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
            />
            <div className="char-counter">{jobDescription.length} chars</div>
          </div>

          {/* Vertical Divider */}
          <div className="panel-divider" />

          {/* Right Panel - Profile */}
          <div className="panel panel--right">
            {/* Upload Resume */}
            <div className="upload-section">
              <label className="section-label">
                Upload Resume
                <span className="badge badge--required">Required</span>
              </label>
              <label className="dropzone" htmlFor="resume">
                <FiUploadCloud fontSize="2rem" color="#ff2d78" />
                <p className="dropzone__title">
                  {resumeFile
                    ? resumeFile.name
                    : "Click to upload or drag & drop"}
                </p>
                <p className="dropzone__subtitle">PDF or DOCX (Max 3MB)</p>
                <input
                  ref={resumeInputRef}
                  hidden
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.docx"
                  onChange={(e) => setResumeFile(e.target.files[0] || null)}
                />
              </label>
            </div>

            {/* OR Divider */}
            <div className="or-divider">
              <span>self description is optional</span>
            </div>

            {/* Quick Self-Description */}
            <div className="self-description">
              <label className="section-label" htmlFor="selfDescription">
                Quick Self-Description
              </label>
              <textarea
                onChange={(e) => {
                  setSelfDescription(e.target.value);
                }}
                id="selfDescription"
                name="selfDescription"
                className="panel__textarea panel__textarea--short"
                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              />
            </div>

            {/* Info Box */}
            <div className="info-box">
              <p>
                A <strong>Resume</strong> and a{" "}
                <strong>Self Description</strong> is required to generate a
                personalized plan.
              </p>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="interview-card__footer">
          <span className="footer-info">AI-Powered Strategy Generation</span>
          <button disabled={isFormInvalid || loading} onClick={handleGenerateReport} className="generate-btn">
            <FaBahai />
            Generate My Interview Strategy
          </button>
        </div>
      </div>

      {/* Recent Reports List */}
      {reports.length > 0 && (
        <section className="recent-reports">
          <h3>My Recent Interview Plans</h3>
          <ul className="reports-list">
            {reports.map((report) => (
              <li
                key={report._id}
                className="report-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p className="report-meta">
                  Generated on {formatDate(report.createdAt)}
                </p>
                <p
                  className={`match-score  `}
                  style={{
                    color: `${report.matchScore >= 80 ? "#3fb950" : report.matchScore >= 60 ? "#f5a623" : "#ff4d4d"}`,
                  }}
                >
                  Match Score: {report.matchScore}%
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default Home;
