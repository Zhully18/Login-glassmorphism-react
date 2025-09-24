import React from "react";
import { FaUser, FaLock } from "react-icons/fa";
import "./LoginForm.css";

const LoginForm = () => {
  return (
    <div className="login-page">
      <div className="login-form">
        <h2>Login</h2>
        <form>
          {/* Username */}
          <div className="input-container">
            <FaUser className="icon" />
            <input type="text" placeholder="Username" />
          </div>

          {/* Password */}
          <div className="input-container">
            <FaLock className="icon" />
            <input type="password" placeholder="Password" />
          </div>

          {/* Options */}
          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit">Login</button>

          <p className="register-link">
            Don’t have an account? <a href="#">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
