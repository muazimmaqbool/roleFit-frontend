import React from "react";
import "../style/headerStyle.scss";
import {
  LuUserRound,
  LuLinkedin,
  LuExternalLink,
  LuGithub,
  LuGlobe,
  LuMail,
  LuLogOut,
} from "react-icons/lu";

//called from App.jsx
const Header = ({ username = "Developer", onLogout }) => {
  return (
    <header className="app-header">
      <div className="header-container">
        {/* Developer Profile */}
        <div className="header-profile">
          <div className="profile-icon">
            <LuUserRound size={19} />
          </div>

          <div className="profile-info">
            <span className="profile-label">Welcome back</span>
            <span className="profile-name">{username}</span>
          </div>
        </div>

        {/* Developer Links */}
        <nav className="header-links">
          <a
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
            aria-label="LinkedIn"
          >
            <LuLinkedin size={17} />
            <span>LinkedIn</span>
            <LuExternalLink size={12} className="external-icon" />
          </a>

          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
            aria-label="GitHub"
          >
            <LuGithub size={17} />
            <span>GitHub</span>
            <LuExternalLink size={12} className="external-icon" />
          </a>

          <a
            href="https://yourportfolio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
            aria-label="Portfolio"
          >
            <LuGlobe size={17} />
            <span>Portfolio</span>
            <LuExternalLink size={12} className="external-icon" />
          </a>

          <a href="mailto:developer@example.com" className="header-link">
            <LuMail size={17} />
            <span>Contact</span>
          </a>
        </nav>

        {/* Logout */}
        <button className="logout-btn" onClick={onLogout} type="button">
          <LuLogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
