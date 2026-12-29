import API_URL from "../api";

import { useEffect, useState } from "react";
import "./CarbonFootprint.css";

function CarbonFootprint() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [units, setUnits] = useState("");
  const [carbon, setCarbon] = useState(null);

  // Existing project emission factor
  const emissionFactor = 0.7;

  // Load appliances from MongoDB
  useEffect(() => {
    const fetchAppliances = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your carbon footprint.");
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

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load appliances."
          );
        }

        setAppliances(data);

        const totalEnergy = data.reduce((total, appliance) => {
          const power = Number(appliance.power) || 0;
          const hours = Number(appliance.hoursPerDay) || 0;

          return total + (power * hours * 30) / 1000;
        }, 0);

        setUnits(totalEnergy.toFixed(1));

        const totalCarbon = totalEnergy * emissionFactor;
        setCarbon(totalCarbon.toFixed(2));
      } catch (err) {
        console.error("Carbon footprint error:", err);
        setError(err.message || "Unable to load appliance data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, []);

  // Calculate carbon emissions manually
  const calculateCarbon = (e) => {
    e.preventDefault();

    const consumption = Number(units);

    if (
      units.trim() === "" ||
      !Number.isFinite(consumption) ||
      consumption <= 0
    ) {
      alert("Please enter valid electricity consumption.");
      return;
    }

    const result = consumption * emissionFactor;
    setCarbon(result.toFixed(2));
  };

  // Determine environmental impact
  const getImpact = () => {
    if (carbon === null) {
      return "--";
    }

    const value = Number(carbon);

    if (value < 100) {
      return "Low";
    }

    if (value < 200) {
      return "Moderate";
    }

    return "High";
  };

  // Find highest monthly energy-consuming appliance
  const highestConsumer =
    appliances.length > 0
      ? appliances.reduce((highest, appliance) => {
          const currentEnergy =
            ((Number(appliance.power) || 0) *
              (Number(appliance.hoursPerDay) || 0) *
              30) /
            1000;

          const highestEnergy =
            ((Number(highest.power) || 0) *
              (Number(highest.hoursPerDay) || 0) *
              30) /
            1000;

          return currentEnergy > highestEnergy
            ? appliance
            : highest;
        })
      : null;

  const monthlyEnergy =
    units !== "" && Number.isFinite(Number(units))
      ? Number(units)
      : 0;

  return (
    <div className="carbon-page">
      {/* Header */}
      <header className="carbon-header">
        <span className="carbon-eyebrow">
          ENVIRONMENTAL IMPACT
        </span>

        <h1>Carbon Footprint 🌱</h1>

        <p>
          Understand the environmental impact of your household
          electricity consumption and discover ways to live greener.
        </p>
      </header>

      {error && (
        <div className="carbon-error" role="alert">
          {error}
        </div>
      )}

      {/* Summary cards */}
      <section className="carbon-summary">
        <article className="carbon-summary-card">
          <div className="carbon-summary-icon">⚡</div>
          <span>Monthly Energy Usage</span>
          <strong>
            {loading ? "..." : `${monthlyEnergy.toFixed(1)} kWh`}
          </strong>
          <small>Based on your appliances</small>
        </article>

        <article className="carbon-summary-card">
          <div className="carbon-summary-icon">🌍</div>
          <span>CO₂ Emissions</span>
          <strong>
            {loading
              ? "..."
              : carbon === null
                ? "--"
                : `${carbon} kg`}
          </strong>
          <small>Estimated monthly emissions</small>
        </article>

        <article className="carbon-summary-card">
          <div className="carbon-summary-icon">🏠</div>
          <span>Total Appliances</span>
          <strong>{loading ? "..." : appliances.length}</strong>
          <small>Registered appliances</small>
        </article>

        <article className="carbon-summary-card">
          <div className="carbon-summary-icon">🌱</div>
          <span>Environmental Impact</span>
          <strong className={`carbon-impact-text ${getImpact().toLowerCase()}`}>
            {loading ? "..." : getImpact()}
          </strong>
          <small>Based on estimated emissions</small>
        </article>
      </section>

      {/* Calculator and emission factor */}
      <section className="carbon-main-grid">
        <div className="carbon-calculator-card">
          <div className="carbon-calculator-heading">
            <div className="carbon-calculator-icon">🌱</div>
            <div>
              <span className="carbon-eyebrow">
                SMART CALCULATOR
              </span>
              <h2>Calculate Your Carbon Footprint</h2>
            </div>
          </div>

          <p className="carbon-description">
            Your electricity consumption is loaded automatically
            from your registered appliances. You can also enter
            a different monthly consumption.
          </p>

          <form onSubmit={calculateCarbon}>
            <div className="carbon-form-group">
              <label htmlFor="carbon-units">
                Monthly Electricity Consumption
              </label>

              <div className="carbon-input-wrapper">
                <input
                  id="carbon-units"
                  type="number"
                  min="0.1"
                  step="0.1"
                  placeholder="Enter electricity consumption"
                  value={units}
                  onChange={(e) => {
                    setUnits(e.target.value);
                    setCarbon(null);
                  }}
                  required
                />

                <span>kWh</span>
              </div>

              <small>
                Enter your monthly electricity usage in units (kWh).
              </small>
            </div>

            <button
              type="submit"
              className="carbon-calculate-button"
              disabled={loading}
            >
              Calculate My Carbon Footprint
              <span>→</span>
            </button>
          </form>

          {carbon !== null && (
            <div className="carbon-result">
              <span className="carbon-result-label">
                YOUR ESTIMATED CO₂ EMISSIONS
              </span>

              <h3>{carbon} kg</h3>

              <p>
                Based on {monthlyEnergy.toFixed(1)} kWh of monthly
                electricity consumption.
              </p>

              <div className="carbon-result-impact">
                Environmental impact:
                <strong className={getImpact().toLowerCase()}>
                  {getImpact()}
                </strong>
              </div>
            </div>
          )}
        </div>

        {/* Emission factor */}
        <div className="carbon-factor-card">
          <div className="carbon-factor-icon">🌍</div>

          <span className="carbon-eyebrow">
            PROJECT CALCULATION
          </span>

          <h2>Emission Factor</h2>

          <div className="carbon-factor-value">
            {emissionFactor.toFixed(1)}
          </div>

          <p>kg CO₂ per kWh</p>

          <div className="carbon-factor-divider" />

          <p className="carbon-factor-description">
            Each unit of electricity is multiplied by this
            illustrative emission factor to estimate carbon
            dioxide emissions.
          </p>

          <span className="carbon-factor-formula">
            Energy Usage × 0.7 = Estimated CO₂
          </span>
        </div>
      </section>

      {/* Environmental impact overview */}
      <section className="carbon-impact-section">
        <div className="carbon-section-heading">
          <div>
            <span className="carbon-eyebrow">
              ENVIRONMENTAL OVERVIEW
            </span>
            <h2>Your Environmental Impact</h2>
          </div>
        </div>

        <div className="carbon-impact-grid">
          <article className="carbon-impact-card">
            <div className="carbon-impact-card-icon">⚡</div>
            <span>Energy Used</span>
            <strong>
              {units !== "" && Number.isFinite(Number(units))
                ? `${monthlyEnergy.toFixed(1)} kWh`
                : "--"}
            </strong>
            <small>Estimated monthly consumption</small>
          </article>

          <article className="carbon-impact-card">
            <div className="carbon-impact-card-icon">🌍</div>
            <span>CO₂ Emissions</span>
            <strong>
              {carbon !== null ? `${carbon} kg` : "--"}
            </strong>
            <small>Estimated monthly emissions</small>
          </article>

          <article className="carbon-impact-card">
            <div className="carbon-impact-card-icon">🌱</div>
            <span>Environmental Impact</span>
            <strong className={`carbon-impact-text ${getImpact().toLowerCase()}`}>
              {getImpact()}
            </strong>
            <small>Based on project thresholds</small>
          </article>
        </div>
      </section>

      {/* Highest consumer */}
      {highestConsumer && (
        <section className="carbon-highest-card">
          <div className="carbon-highest-icon">⚠️</div>

          <div className="carbon-highest-content">
            <span className="carbon-eyebrow">
              ENERGY INSIGHT
            </span>

            <h2>Your Highest Energy Consumer</h2>

            <p>
              <strong>{highestConsumer.name}</strong> currently
              has the highest estimated monthly energy consumption
              among your registered appliances.
            </p>

            <div className="carbon-highest-usage">
              💡 Estimated monthly usage:
              <strong>
                {(
                  ((Number(highestConsumer.power) || 0) *
                    (Number(highestConsumer.hoursPerDay) || 0) *
                    30) /
                  1000
                ).toFixed(1)}{" "}
                kWh/month
              </strong>
            </div>
          </div>
        </section>
      )}

      {/* Saving tips */}
      <section className="carbon-tips-section">
        <div className="carbon-tips-heading">
          <div className="carbon-tips-heading-icon">💡</div>
          <div>
            <span className="carbon-eyebrow">
              GREEN LIVING
            </span>
            <h2>How to Reduce Your Carbon Footprint</h2>
            <p>
              Small changes in your daily energy habits can make
              a positive difference.
            </p>
          </div>
        </div>

        <div className="carbon-tips-grid">
          <article className="carbon-tip-item">
            <div className="carbon-tip-icon">❄️</div>
            <div>
              <h3>Use AC Efficiently</h3>
              <p>
                Avoid unnecessarily low temperature settings
                and switch off your air conditioner when it is
                not needed.
              </p>
            </div>
          </article>

          <article className="carbon-tip-item">
            <div className="carbon-tip-icon">💡</div>
            <div>
              <h3>Switch Off Lights</h3>
              <p>
                Turn off lights and electronic devices when
                they are not being used.
              </p>
            </div>
          </article>

          <article className="carbon-tip-item">
            <div className="carbon-tip-icon">🔌</div>
            <div>
              <h3>Reduce Standby Power</h3>
              <p>
                Unplug devices that remain unused for long
                periods to reduce unnecessary electricity use.
              </p>
            </div>
          </article>

          <article className="carbon-tip-item">
            <div className="carbon-tip-icon">☀️</div>
            <div>
              <h3>Use Renewable Energy</h3>
              <p>
                Consider solar and other renewable energy
                sources to reduce dependence on conventional
                electricity.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Disclaimer */}
      <p className="carbon-disclaimer">
        Note: The emission factor of 0.7 kg CO₂/kWh and the
        resulting emissions are illustrative estimates for the
        EcoWatt project. Actual emissions vary depending on the
        electricity generation mix. These figures are not live
        environmental measurements.
      </p>
    </div>
  );
}

export default CarbonFootprint;
