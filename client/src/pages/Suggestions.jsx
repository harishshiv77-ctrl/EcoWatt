import API_URL from "../api";

import { useEffect, useState } from "react";
import "./Suggestions.css";

function Suggestions() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchAppliances = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your personalized suggestions.");
          return;
        }

        const response = await fetch(
          API_URL + "/api/appliances",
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
          setError(data.message || "Unable to load your appliances.");
        }
      } catch (err) {
        console.error("Suggestions error:", err);
        setError("Unable to connect to the server. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, []);

  // Calculate estimated monthly energy in kWh.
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

  const highestConsumer =
    appliances.length > 0
      ? appliances.reduce((highest, appliance) =>
          calculateMonthlyEnergy(appliance) >
          calculateMonthlyEnergy(highest)
            ? appliance
            : highest
        )
      : null;

  const highestEnergy = highestConsumer
    ? calculateMonthlyEnergy(highestConsumer)
    : 0;

  const maxEnergy = appliances.length
    ? Math.max(...appliances.map(calculateMonthlyEnergy))
    : 0;

  const suggestions = [
    {
      category: "Cooling",
      icon: "❄️",
      title: "Optimize AC Usage",
      description: highestConsumer
        ? `${highestConsumer.name} is currently your highest energy-consuming appliance. Try reducing its daily usage. For air conditioners, a temperature setting around 24–26°C can help improve efficiency.`
        : "Use your air conditioner efficiently and avoid unnecessarily low temperature settings.",
      impact: "High Impact",
      saving: "Reduce cooling energy",
    },
    {
      category: "Peak Hours",
      icon: "🕒",
      title: "Avoid Peak Usage Hours",
      description:
        "Where practical, schedule high-power appliances outside your local peak-demand period. Check your electricity provider's tariff information for applicable peak hours.",
      impact: "High Impact",
      saving: "Manage electricity demand",
    },
    {
      category: "Appliances",
      icon: "🔌",
      title: "Reduce Standby Power",
      description:
        "Switch off or unplug appliances when they are not being used for long periods. This helps reduce unnecessary standby electricity consumption.",
      impact: "Medium Impact",
      saving: "Reduce standby electricity usage",
    },
    {
      category: "Appliances",
      icon: "⚡",
      title: highestConsumer
        ? `Reduce ${highestConsumer.name} Usage`
        : "Reduce High-Power Appliance Usage",
      description: highestConsumer
        ? `${highestConsumer.name} currently uses approximately ${highestEnergy.toFixed(
            1
          )} kWh per month based on your registered usage. Reducing its operating hours can lower your estimated consumption.`
        : "Identify appliances with high power ratings and reduce unnecessary operating time.",
      impact: "High Impact",
      saving: "Lower monthly electricity consumption",
    },
    {
      category: "Lighting",
      icon: "💡",
      title: "Use Energy-Efficient Lighting",
      description:
        "Replace conventional bulbs with energy-efficient LED lights and switch off lights whenever you leave a room.",
      impact: "Medium Impact",
      saving: "Lower lighting consumption",
    },
    {
      category: "Appliances",
      icon: "🧺",
      title: "Run Full Loads",
      description:
        "Use washing machines and dishwashers only when you have a reasonably full load. Choose efficient settings whenever possible.",
      impact: "Medium Impact",
      saving: "Use appliances more efficiently",
    },
    {
      category: "Renewable",
      icon: "☀️",
      title: "Consider Solar Energy",
      description:
        "Explore rooftop solar or other renewable energy options suitable for your home to reduce dependence on conventional electricity.",
      impact: "Long Term",
      saving: "Support renewable energy",
    },
  ];

  const categories = [
    "All",
    "Cooling",
    "Peak Hours",
    "Appliances",
    "Lighting",
    "Renewable",
  ];

  const filteredSuggestions =
    selectedCategory === "All"
      ? suggestions
      : suggestions.filter(
          (item) => item.category === selectedCategory
        );

  if (loading) {
    return (
      <div className="suggestions-page">
        <div className="suggestions-loading">
          <div className="suggestions-spinner"></div>
          <h2>Preparing your energy suggestions</h2>
          <p>Analyzing your registered appliances...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="suggestions-page">
        <div className="suggestions-error">
          <span>⚠️</span>
          <h2>Unable to load suggestions</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="suggestions-page">
      {/* Page Header */}
      <header className="suggestions-header">
        <div>
          <span className="suggestions-eyebrow">
            SMART ENERGY TIPS
          </span>
          <h1>Energy Suggestions 💡</h1>
          <p>
            Discover smarter ways to save electricity, reduce costs,
            and make your home more energy efficient.
          </p>
        </div>

        <div className="suggestions-header-icon">🌿</div>
      </header>

      {/* Overview Cards */}
      <section className="suggestions-stats">
        <div className="suggestion-stat-card">
          <div className="suggestion-stat-icon green">⚡</div>
          <div>
            <span>Monthly Energy Usage</span>
            <strong>{totalEnergy.toFixed(1)} kWh</strong>
            <small>Estimated consumption</small>
          </div>
        </div>

        <div className="suggestion-stat-card">
          <div className="suggestion-stat-icon blue">🏠</div>
          <div>
            <span>Registered Appliances</span>
            <strong>{appliances.length}</strong>
            <small>In your energy profile</small>
          </div>
        </div>

        <div className="suggestion-stat-card">
          <div className="suggestion-stat-icon orange">🔥</div>
          <div>
            <span>Highest Consumer</span>
            <strong className="stat-appliance-name">
              {highestConsumer ? highestConsumer.name : "Not available"}
            </strong>
            <small>
              {highestConsumer
                ? `${highestEnergy.toFixed(1)} kWh/month`
                : "Add appliances to get insights"}
            </small>
          </div>
        </div>
      </section>

      {/* Personalized Recommendation */}
      <section className="personalized-banner">
        <div className="personalized-icon">🌱</div>
        <div className="personalized-content">
          <span>PERSONALIZED RECOMMENDATION</span>

          {highestConsumer ? (
            <>
              <h2>Focus on your {highestConsumer.name}</h2>
              <p>
                It uses an estimated{" "}
                <strong>{highestEnergy.toFixed(1)} kWh/month</strong>.
                Reducing unnecessary usage of this appliance is a good
                place to start.
              </p>
            </>
          ) : (
            <>
              <h2>Start your energy-saving journey</h2>
              <p>
                Add appliances to your account to receive recommendations
                based on your household energy usage.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Category Filters */}
      <section className="suggestions-section">
        <div className="suggestions-section-heading">
          <div>
            <span className="suggestions-eyebrow">EXPLORE TIPS</span>
            <h2>Smart Ways to Save Energy</h2>
            <p>Choose a category to find useful energy-saving ideas.</p>
          </div>
          <span className="tips-count">
            {filteredSuggestions.length} Tips
          </span>
        </div>

        <div className="suggestion-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                selectedCategory === category
                  ? "suggestion-filter active"
                  : "suggestion-filter"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Recommendation Cards */}
        <div className="suggestions-grid">
          {filteredSuggestions.map((suggestion, index) => (
            <article
              className="suggestion-card"
              key={`${suggestion.category}-${suggestion.title}-${index}`}
            >
              <div className="suggestion-card-top">
                <div className="suggestion-card-icon">
                  {suggestion.icon}
                </div>
                <span
                  className={`impact-badge ${
                    suggestion.impact === "High Impact"
                      ? "impact-high"
                      : suggestion.impact === "Long Term"
                      ? "impact-long"
                      : "impact-medium"
                  }`}
                >
                  {suggestion.impact}
                </span>
              </div>

              <span className="suggestion-category">
                {suggestion.category}
              </span>

              <h3>{suggestion.title}</h3>
              <p className="suggestion-description">
                {suggestion.description}
              </p>

              <div className="suggestion-benefit">
                <span>💚</span>
                <div>
                  <small>Possible Benefit</small>
                  <strong>{suggestion.saving}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredSuggestions.length === 0 && (
          <div className="suggestions-empty">
            No suggestions are available in this category.
          </div>
        )}
      </section>

      {/* Energy-Saving Focus */}
      <section className="energy-focus-card">
        <div className="energy-focus-icon">🎯</div>

        <div className="energy-focus-content">
          <span className="suggestions-eyebrow">YOUR ENERGY GOAL</span>
          <h2>Your Energy-Saving Focus</h2>

          {highestConsumer ? (
            <>
              <p>
                Start by reviewing the usage of{" "}
                <strong>{highestConsumer.name}</strong>, your highest
                estimated energy consumer.
              </p>

              <div className="focus-usage">
                <span>Estimated monthly usage</span>
                <strong>{highestEnergy.toFixed(1)} kWh</strong>
              </div>

              <div className="focus-progress-track">
                <div
                  className="focus-progress-value"
                  style={{
                    width: `${
                      maxEnergy > 0
                        ? Math.min((highestEnergy / maxEnergy) * 100, 100)
                        : 0
                    }%`,
                  }}
                ></div>
              </div>

              <small>
                Highest-consuming appliance in your registered profile
              </small>
            </>
          ) : (
            <p>
              Add appliances to start receiving personalized energy-saving
              goals and insights.
            </p>
          )}
        </div>
      </section>

      {/* Current Energy Profile */}
      <section className="energy-profile-card">
        <div className="energy-profile-heading">
          <div>
            <span className="suggestions-eyebrow">YOUR HOUSEHOLD</span>
            <h2>Your Current Energy Profile</h2>
            <p>Based on your registered appliances and usage details.</p>
          </div>
          <div className="profile-heading-icon">📊</div>
        </div>

        {appliances.length > 0 ? (
          <div className="energy-profile-list">
            <div className="energy-profile-row">
              <div>
                <span className="profile-row-icon">🔌</span>
                <span>Total Appliances</span>
              </div>
              <strong>{appliances.length}</strong>
            </div>

            <div className="energy-profile-row">
              <div>
                <span className="profile-row-icon">⚡</span>
                <span>Monthly Consumption</span>
              </div>
              <strong>{totalEnergy.toFixed(1)} kWh</strong>
            </div>

            <div className="energy-profile-row">
              <div>
                <span className="profile-row-icon">🔥</span>
                <span>Highest Consumer</span>
              </div>
              <strong>
                {highestConsumer ? highestConsumer.name : "Not available"}
              </strong>
            </div>
          </div>
        ) : (
          <div className="suggestions-empty">
            No appliances registered yet. Add appliances to see your
            energy profile.
          </div>
        )}
      </section>

      {/* Green Living Message */}
      <section className="green-living-banner">
        <div className="green-living-icon">🌍</div>
        <div>
          <h2>Small Changes. Greener Tomorrow.</h2>
          <p>
            Every energy-saving habit can contribute to a more
            sustainable home. Start with one change today!
          </p>
        </div>
      </section>

      <footer className="suggestions-footer">
        <p>
          EcoWatt provides estimated energy insights based on your
          registered appliance details. Actual savings depend on
          appliance efficiency, usage habits, and electricity tariffs.
        </p>
      </footer>
    </div>
  );
}

export default Suggestions;
