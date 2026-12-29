import API_URL from "../api";

import { useEffect, useState } from "react";
import "./EnergyUsage.css";

function EnergyUsage() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedAppliance, setSelectedAppliance] = useState("");
  const [hours, setHours] = useState("");
  const [calculation, setCalculation] = useState(null);

  // Fetch appliances from MongoDB
  useEffect(() => {
    const fetchAppliances = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your energy usage.");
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
          setError(data.message || "Failed to load appliances.");
          return;
        }

        setAppliances(data);

        if (data.length > 0) {
          setSelectedAppliance(data[0]._id);
        }
      } catch (err) {
        console.error("Energy usage error:", err);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, []);

  // Selected appliance
  const selected = appliances.find(
    (item) => item._id === selectedAppliance
  );

  // Monthly energy for an appliance
  const calculateMonthlyEnergy = (appliance) => {
    const power = Number(appliance.power) || 0;
    const applianceHours = Number(appliance.hoursPerDay) || 0;
    const days = Number(appliance.daysPerMonth) || 30;

    return (power * applianceHours * days) / 1000;
  };

  // Summary calculations
  const totalEnergy = appliances.reduce(
    (total, appliance) =>
      total + calculateMonthlyEnergy(appliance),
    0
  );

  const activeAppliances = appliances.filter(
    (appliance) => appliance.status === "ON"
  ).length;

  const highestConsumer =
    appliances.length > 0
      ? appliances.reduce((highest, appliance) =>
          calculateMonthlyEnergy(appliance) >
          calculateMonthlyEnergy(highest)
            ? appliance
            : highest
        )
      : null;

  const getPercentage = (energy) => {
    if (totalEnergy === 0) return 0;
    return (energy / totalEnergy) * 100;
  };

  // Calculate usage
  const calculateUsage = (e) => {
    e.preventDefault();

    if (!selected) {
      alert("Please select an appliance.");
      return;
    }

    if (
      hours === "" ||
      !Number.isFinite(Number(hours)) ||
      Number(hours) <= 0 ||
      Number(hours) > 24
    ) {
      alert("Please enter valid usage hours between 0 and 24.");
      return;
    }

    const power = Number(selected.power) || 0;
    const usedHours = Number(hours);

    const dailyEnergy = (power * usedHours) / 1000;
    const monthlyEnergy = dailyEnergy * 30;

    const days = Number(selected.daysPerMonth) || 30;
    const currentMonthlyEnergy =
      (power * Number(selected.hoursPerDay) * days) / 1000;

    const difference = currentMonthlyEnergy - monthlyEnergy;

    setCalculation({
      dailyEnergy: dailyEnergy.toFixed(2),
      monthlyEnergy: monthlyEnergy.toFixed(2),
      currentMonthlyEnergy: currentMonthlyEnergy.toFixed(2),
      difference: difference.toFixed(2),
    });
  };

  const handleApplianceChange = (e) => {
    setSelectedAppliance(e.target.value);
    setHours("");
    setCalculation(null);
  };

  return (
    <div className="energy-page">
      {/* Header */}
      <header className="energy-header">
        <div>
          <span className="energy-eyebrow">ENERGY MONITORING</span>
          <h1>Energy Usage <span>⚡</span></h1>
          <p>
            Understand your electricity consumption and discover
            opportunities to save energy.
          </p>
        </div>

        <div className="energy-header-icon">📊</div>
      </header>

      {error && (
        <div className="energy-error">
          {error}
        </div>
      )}

      {/* Summary cards */}
      <section className="energy-stats">
        <article className="energy-stat-card">
          <div className="energy-stat-top">
            <span>Total Monthly Usage</span>
            <span className="energy-stat-icon green">⚡</span>
          </div>
          <h2>{loading ? "..." : `${totalEnergy.toFixed(1)} kWh`}</h2>
          <p>Estimated appliance consumption</p>
        </article>

        <article className="energy-stat-card">
          <div className="energy-stat-top">
            <span>Active Appliances</span>
            <span className="energy-stat-icon blue">🔌</span>
          </div>
          <h2>{loading ? "..." : activeAppliances}</h2>
          <p>Currently switched ON</p>
        </article>

        <article className="energy-stat-card">
          <div className="energy-stat-top">
            <span>Total Appliances</span>
            <span className="energy-stat-icon purple">🏠</span>
          </div>
          <h2>{loading ? "..." : appliances.length}</h2>
          <p>Registered appliances</p>
        </article>

        <article className="energy-stat-card">
          <div className="energy-stat-top">
            <span>Highest Consumer</span>
            <span className="energy-stat-icon orange">📈</span>
          </div>
          <h2 className="energy-highest-name">
            {loading
              ? "..."
              : highestConsumer
                ? highestConsumer.name
                : "None"}
          </h2>
          <p>
            {highestConsumer
              ? `${calculateMonthlyEnergy(highestConsumer).toFixed(1)} kWh/month`
              : "No appliance data"}
          </p>
        </article>
      </section>

      {/* Calculator */}
      <section className="energy-panel">
        <div className="energy-panel-heading">
          <div>
            <span className="energy-eyebrow">SMART CALCULATOR</span>
            <h2>Calculate Energy Usage ⚡</h2>
            <p>
              Compare your current appliance usage with a new daily
              usage schedule.
            </p>
          </div>
          <div className="calculator-icon">🧮</div>
        </div>

        {loading ? (
          <p className="energy-message">Loading appliances...</p>
        ) : appliances.length === 0 ? (
          <div className="energy-empty">
            <span>🔌</span>
            <h3>No appliances found</h3>
            <p>Add appliances first to use the energy calculator.</p>
          </div>
        ) : (
          <form className="energy-form" onSubmit={calculateUsage}>
            <div className="energy-form-grid">
              <div className="energy-field">
                <label htmlFor="energy-appliance">Select Appliance</label>
                <select
                  id="energy-appliance"
                  value={selectedAppliance}
                  onChange={handleApplianceChange}
                >
                  {appliances.map((appliance) => (
                    <option key={appliance._id} value={appliance._id}>
                      {appliance.name} — {appliance.power} W
                    </option>
                  ))}
                </select>
              </div>

              <div className="energy-field">
                <label htmlFor="energy-power">Power Rating</label>
                <div className="energy-input-unit">
                  <input
                    id="energy-power"
                    type="number"
                    value={selected?.power ?? ""}
                    readOnly
                  />
                  <span>Watts</span>
                </div>
              </div>

              <div className="energy-field">
                <label htmlFor="energy-current-hours">Current Usage</label>
                <div className="energy-input-unit">
                  <input
                    id="energy-current-hours"
                    type="number"
                    value={selected?.hoursPerDay ?? ""}
                    readOnly
                  />
                  <span>Hours / day</span>
                </div>
              </div>

              <div className="energy-field">
                <label htmlFor="energy-new-hours">New Daily Usage</label>
                <div className="energy-input-unit">
                  <input
                    id="energy-new-hours"
                    type="number"
                    min="0.5"
                    max="24"
                    step="0.5"
                    placeholder="Example: 5"
                    value={hours}
                    onChange={(e) => {
                      setHours(e.target.value);
                      setCalculation(null);
                    }}
                  />
                  <span>Hours / day</span>
                </div>
              </div>
            </div>

            <button className="energy-calculate-btn" type="submit">
              Calculate My Usage <span>→</span>
            </button>
          </form>
        )}

        {/* Calculation result */}
        {calculation && selected && (
          <div className="energy-result">
            <div className="energy-result-heading">
              <div>
                <span className="energy-eyebrow">YOUR ESTIMATE</span>
                <h3>{selected.name}</h3>
              </div>
              <div className="energy-result-total">
                {calculation.monthlyEnergy}
                <span>kWh / month</span>
              </div>
            </div>

            <div className="energy-result-grid">
              <div>
                <span>Daily Usage</span>
                <strong>{calculation.dailyEnergy} kWh</strong>
              </div>
              <div>
                <span>Current Monthly Usage</span>
                <strong>{calculation.currentMonthlyEnergy} kWh</strong>
              </div>
              <div>
                <span>New Monthly Usage</span>
                <strong>{calculation.monthlyEnergy} kWh</strong>
              </div>
            </div>

            <div className="energy-result-note">
              {Number(calculation.difference) > 0 ? (
                <>
                  <span>🌱</span>
                  <p>
                    Potential reduction of{" "}
                    <strong>{calculation.difference} kWh/month</strong>{" "}
                    compared with your current usage.
                  </p>
                </>
              ) : Number(calculation.difference) < 0 ? (
                <>
                  <span>⚠️</span>
                  <p>
                    This schedule would increase consumption by{" "}
                    <strong>
                      {Math.abs(Number(calculation.difference)).toFixed(2)} kWh/month
                    </strong>.
                  </p>
                </>
              ) : (
                <>
                  <span>ℹ️</span>
                  <p>This schedule matches your current monthly usage.</p>
                </>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Appliance breakdown */}
      <section className="energy-panel">
        <div className="energy-breakdown-heading">
          <div>
            <span className="energy-eyebrow">CONSUMPTION DETAILS</span>
            <h2>Appliance Energy Breakdown</h2>
            <p>Estimated monthly energy use by appliance.</p>
          </div>

          <div className="energy-breakdown-total">
            <strong>{loading ? "..." : totalEnergy.toFixed(1)}</strong>
            <span>kWh / month</span>
          </div>
        </div>

        {loading ? (
          <p className="energy-message">Loading breakdown...</p>
        ) : appliances.length === 0 ? (
          <div className="energy-empty">
            <span>📊</span>
            <h3>No energy data yet</h3>
            <p>Your appliance breakdown will appear here.</p>
          </div>
        ) : (
          <div className="energy-breakdown-list">
            {appliances
              .map((appliance) => ({
                ...appliance,
                energy: calculateMonthlyEnergy(appliance),
              }))
              .sort((a, b) => b.energy - a.energy)
              .map((appliance) => {
                const percentage = getPercentage(appliance.energy);

                return (
                  <div className="energy-breakdown-item" key={appliance._id}>
                    <div className="energy-breakdown-info">
                      <div className="energy-appliance-name">
                        <span className="energy-appliance-dot">⚡</span>
                        <div>
                          <strong>{appliance.name}</strong>
                          <small>
                            {appliance.power} W · {appliance.hoursPerDay} hrs/day
                          </small>
                        </div>
                      </div>

                      <div className="energy-appliance-value">
                        <strong>{appliance.energy.toFixed(1)} kWh</strong>
                        <span>{percentage.toFixed(1)}%</span>
                      </div>
                    </div>

                    <div className="energy-progress-track">
                      <div
                        className="energy-progress-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </section>

      {/* Highest consumer insight */}
      {!loading && highestConsumer && (
        <section className="energy-insight">
          <div className="energy-insight-icon">💡</div>
          <div>
            <span className="energy-eyebrow">ENERGY INSIGHT</span>
            <h2>Your Highest Energy Consumer</h2>
            <p>
              <strong>{highestConsumer.name}</strong> currently has the
              highest estimated monthly consumption at{" "}
              <strong>
                {calculateMonthlyEnergy(highestConsumer).toFixed(1)} kWh/month
              </strong>.
              Consider reviewing its daily usage to find possible savings.
            </p>
          </div>
        </section>
      )}

      <p className="energy-disclaimer">
        Note: These figures are estimates based on the appliance power
        ratings and usage hours you entered. They are not live meter readings.
      </p>
    </div>
  );
}

export default EnergyUsage;
