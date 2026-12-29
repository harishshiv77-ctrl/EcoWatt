import API_URL from "../api";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        API_URL + "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim().toLowerCase(),
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful!");
      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);

      alert(
        "Unable to connect to the server. Make sure the EcoWatt backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-left">

          <Link to="/" className="login-brand">
            <span className="login-brand-icon">🌿</span>
            <span>EcoWatt</span>
          </Link>

          <div className="login-welcome">
            <span className="login-tag">WELCOME BACK</span>

            <h1>
              Power Your Home.
              <br />
              Protect Our Planet.
            </h1>

            <p>
              Welcome back to EcoWatt. Monitor your energy,
              understand your consumption and make smarter
              sustainable choices.
            </p>

            <div className="login-benefits">
              <div>✓ Smart Energy Monitoring</div>
              <div>✓ Track Your Electricity Usage</div>
              <div>✓ Reduce Your Carbon Footprint</div>
            </div>
          </div>

          <p className="login-left-footer">
            Make every unit of energy count.
          </p>

        </div>

        <div className="login-right">

          <div className="login-form-wrapper">

            <div className="login-mobile-logo">
              🌿 EcoWatt
            </div>

            <span className="login-form-tag">YOUR ENERGY DASHBOARD</span>

            <h2>Welcome Back!</h2>

            <p className="login-description">
              Login to continue your sustainable journey.
            </p>

            <form onSubmit={handleLogin}>

              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>

                <div className="login-password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login to EcoWatt →"}
              </button>

            </form>

            <div className="login-register">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </div>

            <Link to="/" className="login-home-link">
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
