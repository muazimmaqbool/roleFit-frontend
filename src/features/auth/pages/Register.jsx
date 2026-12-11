import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../style/auth.form.scss";
import { useAuth } from "../hooks/useAuth";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
const Register = () => {
  const { loading, handleRegister } = useAuth();
  const [username, setusername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [showPassword, setshowPassword] = useState(false);
  const [showConfirmPassword, setshowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  // console.log("errorMessage:",errorMessage)
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    setErrorMessage("");

    const isSuccess = await handleRegister({ username, email, password });
    if (!isSuccess) {
      setErrorMessage("Registration failed. Please try again.");
      return;
    }

    setusername("");
    setEmail("");
    setPassword("");
    setconfirmPassword("");

    navigate("/");
  };
  if (loading) {
    return (
      <main>
        <h1>Loading.......</h1>
      </main>
    );
  }
  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              value={username}
              onChange={(e) => {
                setusername(e.target.value);
              }}
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
            />
          </div>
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
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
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
          <div className="input-group">
            <label htmlFor="confirm-password">Confirm Password</label>
            <div className="password-input">
              <input
                value={confirmPassword}
                onChange={(e) => {
                  setconfirmPassword(e.target.value);
                }}
                type={showConfirmPassword ? "text" : "password"}
                id="confirm-password"
                name="confirm-password"
                placeholder="Confirm password"
              />
              {showConfirmPassword ? (
                <FaRegEyeSlash
                  className="password-eye"
                  onClick={() => setshowConfirmPassword(false)}
                />
              ) : (
                <FaRegEye
                  className="password-eye"
                  onClick={() => setshowConfirmPassword(true)}
                />
              )}
            </div>
          </div>
          <button disabled={loading} className="button primary-button">
            Register
          </button>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
        </form>
        <p>
          Already have an account? <Link to={"/login"}>Login</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Register;
