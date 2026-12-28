
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./AppLayout.css";

function AppLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  const navItems = [
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/appliances", icon: "🔌", label: "Appliances" },
    { path: "/energyusage", icon: "⚡", label: "Energy Usage" },
    { path: "/bill", icon: "💰", label: "Bill Estimator" },
    { path: "/carbon", icon: "🌱", label: "Carbon Footprint" },
    { path: "/suggestions", icon: "💡", label: "Suggestions" },
  ];

  return (
    <div className="eco-dashboard app-layout">
      <aside className="eco-sidebar">
        <NavLink to="/" className="eco-logo">
          <span className="eco-logo-icon">🌿</span>
          EcoWatt
        </NavLink>

        <div className="eco-sidebar-label">MAIN MENU</div>

        <nav className="eco-sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `eco-nav-link ${isActive ? "active" : ""}`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="eco-sidebar-bottom">
          <div className="eco-sidebar-help">
            <span>🌍</span>
            <p>
              Small steps today create a greener tomorrow.
            </p>
          </div>

          <button
            className="eco-logout-button"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      <main className="app-layout-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
