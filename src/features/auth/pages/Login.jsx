import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../style/auth.form.scss";
import { useAuth } from "../hooks/useAuth";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

//used inside app.routes.jsx file to render the login page when the user navigates to /login route
const Login = () => {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setshowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  // console.log("errorMessage:", errorMessage);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage("Please fill email and password fields");
      return;
    }
    setErrorMessage("");
    const result = await handleLogin({ email, password });

    if (!result.success) {
      setErrorMessage(result.message);
      return;
    }
    navigate("/");

    setEmail("");
    setPassword("");
  };

  if (loading) {
    return (
      <main>
        {loading && (
          <div className="loading-overlay">
            <div className="loading-card">
              <div className="loader"></div>

              <h2>Waking up the server...</h2>

              <p>
                Please be patient! Our server is waking up after a period of
                inactivity.
              </p>

              <span>This may take 30–60 seconds</span>
            </div>
          </div>
        )}
      </main>
    );
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter password"
              />
              {showPassword ? (
                <FaRegEyeSlash
                  className="password-eye"
                  onClick={() => setshowPassword(false)}
                />
              ) : (
                <FaRegEye
                  className="password-eye"
                  onClick={() => setshowPassword(true)}
                />
              )}
            </div>
          </div>
          <button
            disabled={loading || email === "" || password === ""}
            className="button primary-button"
          >
            Login
          </button>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
        </form>
        <p>
          Don't have an account? <Link to={"/register"}>Register</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Login;
