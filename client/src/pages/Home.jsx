
import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  {
    icon: "⚡",
    title: "Energy Monitoring",
    description:
      "Understand your electricity consumption and track how much energy your household uses.",
    color: "green",
  },
  {
    icon: "📊",
    title: "Usage Analytics",
    description:
      "Explore appliance usage and identify where you can make meaningful energy savings.",
    color: "blue",
  },
  {
    icon: "💰",
    title: "Bill Estimation",
    description:
      "Estimate your monthly electricity expenses using your household energy consumption.",
    color: "yellow",
  },
  {
    icon: "🌱",
    title: "Carbon Tracking",
    description:
      "Understand your estimated carbon footprint and take steps towards greener living.",
    color: "purple",
  },
];

const steps = [
  {
    number: "01",
    icon: "🏠",
    title: "Add Your Appliances",
    description:
      "Enter your household appliances, power ratings and daily usage.",
  },
  {
    number: "02",
    icon: "📈",
    title: "Understand Your Usage",
    description:
      "Explore estimated electricity consumption and appliance breakdowns.",
  },
  {
    number: "03",
    icon: "🌿",
    title: "Save More Energy",
    description:
      "Use practical recommendations to make smarter energy decisions.",
  },
];

const benefits = [
  "Understand household electricity consumption",
  "Identify high-energy-consuming appliances",
  "Estimate electricity costs",
  "Discover practical energy-saving ideas",
];

function Home() {
  return (
    <main className="eco-home">
      {/* Navigation */}
      <header className="eco-header">
        <nav className="eco-nav">
          <Link to="/" className="eco-brand">
            <span className="eco-brand-icon">🌿</span>
            <span>Eco<span>Watt</span></span>
          </Link>

          <div className="eco-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About</a>
          </div>

          <div className="eco-nav-actions">
            <Link to="/login" className="eco-login">
              Log In
            </Link>
            <Link to="/register" className="eco-nav-cta">
              Get Started <span>→</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="eco-hero">
        <div className="eco-hero-inner">
          <div className="eco-hero-content">
            <div className="eco-eyebrow">
              <span>⚡</span> SMART ENERGY MANAGEMENT
            </div>

            <h1>
              Take Control of Your Energy.
              <span>Save More. Live Greener.</span>
            </h1>

            <p className="eco-hero-description">
              Monitor your electricity consumption, understand your
              appliance usage, estimate your bills and reduce your
              environmental impact with EcoWatt.
            </p>

            <div className="eco-hero-actions">
              <Link to="/register" className="eco-primary-btn">
                Get Started – It's Free <span>→</span>
              </Link>

              <a href="#features" className="eco-secondary-btn">
                Explore Features
              </a>
            </div>

            <div className="eco-trust">
              <div><span>✓</span> Smart Energy Monitoring</div>
              <div><span>✓</span> Usage Insights</div>
              <div><span>✓</span> Sustainable Living</div>
            </div>
          </div>

          {/* Hero Dashboard Illustration */}
          <div className="eco-hero-visual">
            <div className="eco-glow"></div>

            <div className="eco-floating-leaf leaf-one">🌿</div>
            <div className="eco-floating-leaf leaf-two">🍃</div>

            <div className="eco-preview-card">
              <div className="eco-preview-top">
                <div>
                  <span className="eco-preview-label">ENERGY OVERVIEW</span>
                  <h3>Your Energy Dashboard</h3>
                </div>
                <span className="eco-live-dot"></span>
              </div>

              <div className="eco-preview-main">
                <div>
                  <span>Monthly Energy Usage</span>
                  <h2>412 <small>kWh</small></h2>
                  <p>Illustrative preview</p>
                </div>
                <div className="eco-energy-symbol">⚡</div>
              </div>

              <div className="eco-preview-chart">
                <div className="eco-chart-heading">
                  <span>Weekly Usage</span>
                  <span>Sample data</span>
                </div>

                <div className="eco-chart-bars">
                  {[42, 65, 48, 80, 58, 72, 52].map((height, index) => (
                    <div className="eco-chart-column" key={index}>
                      <div
                        className="eco-chart-bar"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span>
                        {["M", "T", "W", "T", "F", "S", "S"][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eco-preview-bottom">
                <div>
                  <span>Estimated Bill</span>
                  <strong>₹2,840</strong>
                </div>
                <div>
                  <span>Estimated CO₂</span>
                  <strong>296 kg</strong>
                </div>
              </div>
            </div>

            <div className="eco-floating-card">
              <span>🌱</span>
              <div>
                <strong>Smarter Energy Choices</strong>
                <small>Build greener habits</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics / Value Highlights */}
      <section className="eco-highlights">
        <div className="eco-highlight">
          <span className="eco-highlight-icon">⚡</span>
          <div>
            <strong>Monitor</strong>
            <p>Electricity usage</p>
          </div>
        </div>

        <div className="eco-highlight">
          <span className="eco-highlight-icon">📊</span>
          <div>
            <strong>Analyze</strong>
            <p>Appliance consumption</p>
          </div>
        </div>

        <div className="eco-highlight">
          <span className="eco-highlight-icon">💰</span>
          <div>
            <strong>Estimate</strong>
            <p>Monthly electricity bills</p>
          </div>
        </div>

        <div className="eco-highlight">
          <span className="eco-highlight-icon">🌍</span>
          <div>
            <strong>Reduce</strong>
            <p>Environmental impact</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="eco-section eco-features" id="features">
        <div className="eco-section-heading">
          <span className="eco-section-label">WHY ECOWATT?</span>
          <h2>
            Everything You Need to
            <span> Manage Energy Smarter.</span>
          </h2>
          <p>
            One simple platform to understand your energy usage,
            manage costs and build a sustainable lifestyle.
          </p>
        </div>

        <div className="eco-feature-grid">
          {features.map((feature) => (
            <article className="eco-feature-card" key={feature.title}>
              <div className={`eco-feature-icon ${feature.color}`}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to="/register">
                Explore more <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="eco-section eco-how" id="how-it-works">
        <div className="eco-section-heading">
          <span className="eco-section-label">HOW IT WORKS</span>
          <h2>
            Start Your Energy-Saving
            <span> Journey in 3 Steps.</span>
          </h2>
          <p>
            Getting started with smarter energy management is simple.
          </p>
        </div>

        <div className="eco-steps">
          {steps.map((step) => (
            <article className="eco-step-card" key={step.number}>
              <span className="eco-step-number">{step.number}</span>
              <div className="eco-step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="eco-dashboard-section">
        <div className="eco-dashboard-content">
          <span className="eco-section-label">YOUR ENERGY. YOUR CONTROL.</span>
          <h2>
            All Your Energy Insights,
            <span> in One Dashboard.</span>
          </h2>
          <p>
            Get a clear overview of your appliance usage, estimated
            electricity costs and carbon footprint from one convenient
            dashboard.
          </p>

          <ul>
            <li>✓ Monitor appliance consumption</li>
            <li>✓ View estimated electricity expenses</li>
            <li>✓ Understand your carbon footprint</li>
            <li>✓ Discover energy-saving suggestions</li>
          </ul>

          <Link to="/register" className="eco-primary-btn">
            Explore Your Dashboard <span>→</span>
          </Link>
        </div>

        <div className="eco-dashboard-art">
          <div className="eco-dashboard-window">
            <div className="eco-window-header">
              <div className="eco-window-dots">
                <i></i><i></i><i></i>
              </div>
              <span>EcoWatt Dashboard Preview</span>
            </div>

            <div className="eco-window-body">
              <div className="eco-window-sidebar">
                <div className="eco-window-logo">🌿 EcoWatt</div>
                <span className="selected">▦ Dashboard</span>
                <span>⚡ Appliances</span>
                <span>📈 Energy Usage</span>
                <span>₹ Bill Estimator</span>
                <span>🌍 Carbon Footprint</span>
              </div>

              <div className="eco-window-main">
                <h3>Welcome to EcoWatt</h3>
                <p>Your energy overview</p>

                <div className="eco-window-stats">
                  <div>
                    <span>Energy Usage</span>
                    <strong>412 kWh</strong>
                  </div>
                  <div>
                    <span>Estimated Bill</span>
                    <strong>₹2,840</strong>
                  </div>
                  <div>
                    <span>Carbon Emission</span>
                    <strong>296 kg</strong>
                  </div>
                </div>

                <div className="eco-window-chart">
                  <span>Energy Consumption Overview</span>
                  <div className="eco-window-chart-bars">
                    {[55, 75, 45, 90, 65, 80].map((height, index) => (
                      <i key={index} style={{ height: `${height}%` }}></i>
                    ))}
                  </div>
                </div>

                <small>Illustrative dashboard data</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="eco-section eco-about" id="about">
        <div className="eco-about-visual">
          <div className="eco-about-icon">🌎</div>
          <div className="eco-about-circle">
            <span>🌱</span>
          </div>
        </div>

        <div className="eco-about-content">
          <span className="eco-section-label">ABOUT ECOWATT</span>
          <h2>
            Make Every Unit of
            <span> Electricity Count.</span>
          </h2>
          <p>
            EcoWatt helps households understand their energy
            consumption and make informed decisions. By managing
            appliances, estimating costs and understanding emissions,
            you can work towards a more efficient and sustainable future.
          </p>

          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span>✓</span> {benefit}
              </li>
            ))}
          </ul>

          <Link to="/register" className="eco-primary-btn">
            Start Saving Energy <span>→</span>
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="eco-cta">
        <div className="eco-cta-decoration">🌿</div>
        <span>MAKE A SMARTER CHOICE TODAY</span>
        <h2>
          Your Energy. Your Savings.
          <br />
          <strong>A Greener Tomorrow.</strong>
        </h2>
        <p>
          Take the first step towards understanding and managing
          your household energy consumption.
        </p>
        <Link to="/register" className="eco-cta-button">
          Get Started – It's Free <span>→</span>
        </Link>
      </section>

      {/* Footer */}
      <footer className="eco-footer">
        <div className="eco-footer-main">
          <div className="eco-footer-brand">
            <Link to="/" className="eco-brand">
              <span className="eco-brand-icon">🌿</span>
              <span>Eco<span>Watt</span></span>
            </Link>
            <p>
              Smart energy management for a greener and more
              sustainable future.
            </p>
          </div>

          <div className="eco-footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>

          <div className="eco-footer-links">
            <h4>Get Started</h4>
            <Link to="/register">Create Account</Link>
            <Link to="/login">Login</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>

        <div className="eco-footer-bottom">
          <span>© 2026 EcoWatt. All rights reserved.</span>
          <span>Designed for a greener tomorrow 🌱</span>
        </div>
      </footer>
    </main>
  );
}

export default Home;
