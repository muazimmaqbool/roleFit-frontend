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
import { useAuth } from "../../auth/hooks/useAuth";

//called from App.jsx
const Header = () => {
     const { loading, handleLogout,user } = useAuth()
    //  console.log("user from header.jsx:", user);
     const logoutUserFunction=async (e)=>{
        e.preventDefault();
        await handleLogout();
     }
     if(loading){
      return (<main><h1>Loading.......</h1></main>)
  }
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
           {user &&  <span className="profile-name">{user?.name || user.username}</span>}
          </div>
        </div>

        {/* Developer Links */}
        <nav className="header-links">
          <a
            href="https://www.linkedin.com/in/muazim-maqbool/"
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
            href="https://github.com/muazimmaqbool"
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
            href="https://my-portfolio.muazimmaqbool7.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
            aria-label="Portfolio"
          >
            <LuGlobe size={17} />
            <span>Portfolio</span>
            <LuExternalLink size={12} className="external-icon" />
          </a>

          <a href="mailto:muazimmaqbool7@gmail.com" className="header-link">
            <LuMail size={17} />
            <span>Contact</span>
          </a>
        </nav>

        {/* Logout */}
       {!user &&  <button className="logout-btn" onClick={logoutUserFunction} type="button">
          <LuLogOut size={17} />
          <span>Logout</span>
        </button>}
      </div>
    </header>
  );
};

export default Header;
