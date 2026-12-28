import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">

      {/* =========================
          EcoWatt Logo
         ========================= */}
      <div className="sidebar-logo">
        <img
          src="/ecowatt-logo.svg"
          alt="EcoWatt"
        />

        <div>
          <h2>EcoWatt</h2>
          <span>Smart Energy</span>
        </div>
      </div>


      {/* =========================
          Sidebar Navigation
         ========================= */}
      <nav className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>📊</span>
          Dashboard
        </NavLink>


        <NavLink
          to="/appliances"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>⚡</span>
          Appliances
        </NavLink>


        <NavLink
          to="/energy"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>📈</span>
          Energy Usage
        </NavLink>


        <NavLink
          to="/bill"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>💰</span>
          Bill Estimator
        </NavLink>


        <NavLink
          to="/carbon"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>🌱</span>
          Carbon Footprint
        </NavLink>


        <NavLink
          to="/suggestions"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span>💡</span>
          Suggestions
        </NavLink>

      </nav>


      {/* =========================
          Bottom Section
         ========================= */}
      <div className="sidebar-bottom">

        <div className="eco-tip">
          <span>🌿</span>

          <div>
            <strong>Eco Tip</strong>
            <p>
              Save energy, save the planet.
            </p>
          </div>
        </div>


        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <span>↪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Navbar;