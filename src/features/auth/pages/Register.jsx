import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../style/auth.form.scss"
import { useAuth } from "../hooks/useAuth";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
const Register = () => {
  const { loading, handleRegister } = useAuth();
  const [username, setusername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [showPassword, setshowPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    await handleRegister({ username, email,confirmPassword });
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
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type={showPassword === "password" ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter password"
              />
              {showPassword === "password" ? (
                <FaRegEyeSlash
                  className="password-eye"
                  onClick={() => setshowPassword("")}
                />
              ) : (
                <FaRegEye
                  className="password-eye"
                  onClick={() => setshowPassword("password")}
                />
              )}
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="confirm-password">Confirm Password</label>
            <div className="password-input">
              <input
                onChange={(e) => {
                  setconfirmPassword(e.target.value);
                }}
                type={showPassword === "confirmPassword" ? "text" : "password"}
                id="confirm-password"
                name="confirm-password"
                placeholder="Confirm password"
              />
              {showPassword === "confirmPassword" ? (
                <FaRegEyeSlash
                  className="password-eye"
                  onClick={() => setshowPassword("")}
                />
              ) : (
                <FaRegEye
                  className="password-eye"
                  onClick={() => setshowPassword("confirmPassword")}
                />
              )}
            </div>
          </div>
          <button disabled={username==="" || email==="" || password==="" || confirmPassword==="" } className="button primary-button">Register</button>
        </form>
        <p>
          Already have an account? <Link to={"/login"}>Login</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Register;
