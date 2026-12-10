import React from "react";
import "../style/home.scss";
const Home = () => {
  return (
    <main className="home-page">
      {/* Page Header */}
      <header className="page-header">
        <h1>
          Create Your Custom <span className="highlight">Interview Plan</span>
        </h1>
        <p>
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>
      </header>

      <div className="home-content">
        <div className="interview-input-group">
          {/* left side */}
          <div className="left">
            <p>Target Job Description</p>

            <textarea
              name="jobDescription"
              id="jobDescription"
              placeholder="Enter job description here..."
            ></textarea>
          </div>

          {/* right side */}
          <div className="right">
            {/* for resume */}
            <div className="input-group">
              <div className="resume-upload">
                <p>Upload Resume</p>
                <small>
                  (Use Resume and self description together for best results)
                </small>
              </div>
              <label className="file-label" htmlFor="resume">
                Upload Resume
              </label>
              <input
                hidden
                type="file"
                name="resume"
                id="resume"
                accept=".pdf"
              />
            </div>
            <div className="input-group">
              <label htmlFor="selfDescription">Self Description</label>
              <textarea
                className="selfDescription"
                id="selfDescription"
                placeholder="Describe yourself in a few sentences..."
              ></textarea>
            </div>
          </div>
        </div>

        <div className="interview-footer">
          <span className="footer-info">
            AI-Powered Strategy Generation &bull; Approx 30s
          </span>
          <button
            //  onClick={handleGenerateReport}
            className="generate-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            Generate My Interview Strategy
          </button>
        </div>

      </div>

    </main>
  );
};

export default Home;
