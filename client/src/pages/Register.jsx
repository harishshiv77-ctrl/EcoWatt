import API_URL from "../api";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        API_URL + "/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful!");
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        "Unable to connect to the server. Make sure the EcoWatt backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="eco-register">
      <div className="register-top">
        <Link to="/" className="register-brand">
          <span className="register-brand-icon">🌿</span>
          <span>EcoWatt</span>
        </Link>

        <p>
          Already have an account?{" "}
          <Link to="/login">Log In</Link>
        </p>
      </div>

      <section className="register-layout">
        <div className="register-intro">
          <span className="register-tag">
            🌱 SMART ENERGY MANAGEMENT
          </span>

          <h1>
            Start Your Journey Towards a
            <span> Greener Future.</span>
          </h1>

          <p>
            Create your EcoWatt account and take control of your
            household energy consumption, electricity expenses
            and environmental impact.
          </p>

          <div className="register-benefits">
            <div>
              <span>✓</span>
              Smart Energy Monitoring
            </div>
            <div>
              <span>✓</span>
              Track Appliance Consumption
            </div>
            <div>
              <span>✓</span>
              Discover Energy-Saving Ideas
            </div>
          </div>

          <div className="register-decoration">
            <span>🌿</span>
            <span>⚡</span>
            <span>🌱</span>
          </div>
        </div>

        <div className="register-card">
          <div className="register-card-heading">
            <div className="register-card-icon">🌿</div>

            <h2>Create Your Account</h2>

            <p>
              Join EcoWatt and start managing your energy smarter.
            </p>
          </div>

          <form onSubmit={handleRegister}>
            <div className="register-field">
              <label htmlFor="register-name">Full Name</label>
              <input
                id="register-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email Address</label>
              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <small>Minimum 6 characters</small>
            </div>

            <div className="register-field">
              <label htmlFor="register-confirm-password">
                Confirm Password
              </label>
              <input
                id="register-confirm-password"
                type="password"
                name="confirmPassword"
                placeholder="Enter your password again"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <p className="register-login">
            Already have an account?
            <Link to="/login"> Log In</Link>
          </p>

          <div className="register-security">
            🌱 Building a greener tomorrow, one home at a time.
          </div>
        </div>
      </section>

      <footer className="register-footer">
        © 2026 EcoWatt. All rights reserved.
      </footer>
    </main>
  );
}

export default Register;
