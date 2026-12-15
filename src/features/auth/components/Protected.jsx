import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";

//used to check whether the user is logged in or not and if not then redirect the user to login page
//used inside app.routes.jsx file to protect the routes that require authentication
const Protected = ({ children }) => {
  const { loading, user } = useAuth();
  // console.log("user inside Protected.jsx:", user);
  if (loading) {
    return (
      <main>
        {user ? <h1>Loading...</h1>: <div className="loading-overlay">
            <div className="loading-card">
              <div className="loader"></div>

              <h2>Waking up the server...</h2>

              <p>
                Please be patient! Our server is waking up after a period of
                inactivity.
              </p>

              <span>This may take 30–60 seconds</span>
            </div>
          </div>}
      </main>
    );
  }
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default Protected;
