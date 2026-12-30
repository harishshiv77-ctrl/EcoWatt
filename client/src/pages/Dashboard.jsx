
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Unable to load user:", error);
      }
    }
  }, []);

  useEffect(() => {
    const fetchAppliances = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          navigate("/login");
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/appliances",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setAppliances(Array.isArray(data) ? data : []);
        } else {
          setError(data.message || "Failed to load appliances.");
        }
      } catch (error) {
        console.error("Dashboard appliance error:", error);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, [navigate]);

  const userName = user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  // Dynamic greeting based on the user's local time
  const currentHour = new Date().getHours();

  const greeting =
    currentHour >= 5 && currentHour < 12
      ? "Good Morning"
      : currentHour >= 12 && currentHour < 17
      ? "Good Afternoon"
      : currentHour >= 17 && currentHour < 21
      ? "Good Evening"
      : "Good Night";

  const calculateMonthlyEnergy = (appliance) => {
    const power = Number(appliance.power) || 0;
    const hours = Number(appliance.hoursPerDay) || 0;

    return (power * hours * 30) / 1000;
  };

  const totalEnergy = appliances.reduce(
    (total, appliance) =>
      total + calculateMonthlyEnergy(appliance),
    0
  );

  const calculateBill = (units) => {
    if (units <= 100) return units * 2.5;

    if (units <= 200) {
      return 100 * 2.5 + (units - 100) * 4;
    }

    if (units <= 400) {
      return 100 * 2.5 + 100 * 4 + (units - 200) * 6;
    }

    return (
      100 * 2.5 +
      100 * 4 +
      200 * 6 +
      (units - 400) * 8
    );
  };

  const estimatedBill = calculateBill(totalEnergy);
  const carbonFootprint = totalEnergy * 0.7;

  const activeAppliances = appliances.filter(
    (appliance) => appliance.status === "ON"
  ).length;

  const getPercentage = (energy) => {
    if (totalEnergy <= 0) return 0;

    return Math.round((energy / totalEnergy) * 100);
  };

  // Illustrative data only: historical readings are not yet stored.
  const chartData = [
    { day: "Mon", energy: 7.2 },
    { day: "Tue", energy: 8.1 },
    { day: "Wed", energy: 6.8 },
    { day: "Thu", energy: 9.2 },
    { day: "Fri", energy: 8.4 },
    { day: "Sat", energy: 7.6 },
    { day: "Sun", energy: 8.4 },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="eco-dashboard">

      {/* SIDEBAR */}

      <aside className="eco-sidebar">

        <Link to="/" className="eco-logo">
          <span className="eco-logo-icon">🌿</span>
          <span>EcoWatt</span>
        </Link>

        <div className="eco-sidebar-label">MAIN MENU</div>

        <nav className="eco-sidebar-nav">

          <Link to="/dashboard" className="eco-nav-link active">
            <span>▦</span> Dashboard
          </Link>

          <Link to="/appliances" className="eco-nav-link">
            <span>⚡</span> Appliances
          </Link>

          <Link to="/energyusage" className="eco-nav-link">
            <span>↗</span> Energy Usage
          </Link>

          <Link to="/bill" className="eco-nav-link">
            <span>₹</span> Bill Estimator
          </Link>

          <Link to="/carbon" className="eco-nav-link">
            <span>🌱</span> Carbon Footprint
          </Link>

          <Link to="/suggestions" className="eco-nav-link">
            <span>💡</span> Suggestions
          </Link>

        </nav>

        <div className="eco-sidebar-bottom">

          <div className="eco-sidebar-help">
            <span>🌍</span>
            <p>Small changes make a greener future.</p>
          </div>

          <button
            className="eco-logout-button"
            onClick={handleLogout}
          >
            <span>↪</span> Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="eco-dashboard-main">

        {/* HEADER */}

        <header className="eco-dashboard-header">

          <div>
            <p className="eco-overline">YOUR ENERGY OVERVIEW</p>

            <h1>{greeting}, {userName}! 👋</h1>

            <p className="eco-header-subtitle">
              Here's what's happening with your household energy.
            </p>
          </div>

          <div className="eco-profile">
            <div className="eco-profile-avatar">
              {userInitial}
            </div>

            <div className="eco-profile-info">
              <strong>{userName}</strong>
              <span>EcoWatt Member</span>
            </div>
          </div>

        </header>

        {error && (
          <div className="eco-dashboard-error">
            {error}
          </div>
        )}

        {/* STATISTICS */}

        <section className="eco-stat-grid">

          <div className="eco-stat-card">
            <div className="eco-stat-top">
              <div className="eco-stat-icon energy-icon">⚡</div>
              <span className="eco-stat-caption">MONTHLY</span>
            </div>

            <p>Energy Used</p>

            <h2>
              {loading ? "..." : `${totalEnergy.toFixed(1)} kWh`}
            </h2>

            <span className="eco-stat-description">
              Estimated monthly consumption
            </span>
          </div>

          <div className="eco-stat-card">
            <div className="eco-stat-top">
              <div className="eco-stat-icon bill-icon">₹</div>
              <span className="eco-stat-caption">ESTIMATE</span>
            </div>

            <p>Estimated Bill</p>

            <h2>
              {loading ? "..." : `₹${estimatedBill.toFixed(0)}`}
            </h2>

            <span className="eco-stat-description">
              Based on estimated usage and sample tariff
            </span>
          </div>

          <div className="eco-stat-card">
            <div className="eco-stat-top">
              <div className="eco-stat-icon carbon-icon">🌱</div>
              <span className="eco-stat-caption">ESTIMATE</span>
            </div>

            <p>Carbon Footprint</p>

            <h2>
              {loading ? "..." : `${carbonFootprint.toFixed(1)} kg`}
            </h2>

            <span className="eco-stat-description">
              Estimated CO₂ emissions
            </span>
          </div>

          <div className="eco-stat-card">
            <div className="eco-stat-top">
              <div className="eco-stat-icon appliance-icon">🔌</div>
              <span className="eco-stat-caption">LIVE STATUS</span>
            </div>

            <p>Active Appliances</p>

            <h2>
              {loading ? "..." : activeAppliances}
            </h2>

            <span className="eco-stat-description">
              {appliances.length} registered appliances
            </span>
          </div>

        </section>

        {/* CHART AND BREAKDOWN */}

        <section className="eco-dashboard-content-grid">

          <div className="eco-dashboard-panel eco-chart-panel">

            <div className="eco-panel-heading">
              <div>
                <h3>Energy Consumption</h3>
                <p>Illustrative weekly energy trend</p>
              </div>

              <span className="eco-chart-period">7 Days</span>
            </div>

            <div className="eco-chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart
                  data={chartData}
                  margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="#e8eee9"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#718078", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#718078", fontSize: 12 }}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e5eee7",
                    }}
                    formatter={(value) => [`${value} kWh`, "Energy"]}
                  />

                  <Line
                    type="monotone"
                    dataKey="energy"
                    stroke="#16a34a"
                    strokeWidth={3}
                    dot={{ fill: "#16a34a", r: 4 }}
                    activeDot={{ r: 7 }}
                  />

                </LineChart>
              </ResponsiveContainer>
            </div>

            <p className="eco-chart-note">
              Sample chart values, not actual historical meter readings.
            </p>

          </div>

          <div className="eco-dashboard-panel eco-breakdown-panel">

            <div className="eco-panel-heading">
              <div>
                <h3>Energy Breakdown</h3>
                <p>Consumption by appliance</p>
              </div>
            </div>

            {loading ? (
              <p className="eco-empty-message">Loading appliances...</p>
            ) : appliances.length === 0 ? (
              <div className="eco-empty-state">
                <span>🔌</span>
                <p>No appliances added yet.</p>
                <Link to="/appliances">Add your first appliance</Link>
              </div>
            ) : (
              <div className="eco-breakdown-list">

                {appliances
                  .slice()
                  .sort(
                    (a, b) =>
                      calculateMonthlyEnergy(b) -
                      calculateMonthlyEnergy(a)
                  )
                  .slice(0, 5)
                  .map((appliance) => {
                    const energy = calculateMonthlyEnergy(appliance);
                    const percentage = getPercentage(energy);

                    return (
                      <div
                        className="eco-breakdown-item"
                        key={appliance._id}
                      >
                        <div className="eco-breakdown-label">
                          <span>{appliance.name}</span>
                          <strong>{percentage}%</strong>
                        </div>

                        <div className="eco-breakdown-track">
                          <div
                            className="eco-breakdown-fill"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>

                        <span className="eco-breakdown-energy">
                          {energy.toFixed(1)} kWh / month
                        </span>
                      </div>
                    );
                  })}

              </div>
            )}

            <Link to="/appliances" className="eco-panel-link">
              Manage Appliances →
            </Link>

          </div>

        </section>

        {/* SMART TIP */}

        <section className="eco-smart-tip">

          <div className="eco-tip-icon">💡</div>

          <div className="eco-tip-content">
            <span>SMART ENERGY TIP</span>

            <h3>Make your energy use smarter!</h3>

            <p>
              {appliances.length > 0
                ? `You have ${appliances.length} appliance${
                    appliances.length > 1 ? "s" : ""
                  } registered. Review your highest energy-consuming appliances and try reducing their daily usage.`
                : "Start by adding your household appliances to receive useful energy insights and saving suggestions."}
            </p>
          </div>

          <Link to="/suggestions" className="eco-tip-link">
            Explore Tips →
          </Link>

        </section>

        {/* FOOTER */}

        <footer className="eco-dashboard-footer">
          <span>© 2026 EcoWatt. Smart Energy. Greener Living.</span>
          <span>🌿 Make every unit count.</span>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
