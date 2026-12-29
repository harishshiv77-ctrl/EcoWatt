import API_URL from "../api";

import { useEffect, useState } from "react";
import "./BillEstimator.css";

function BillEstimator() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [units, setUnits] = useState("");
  const [bill, setBill] = useState(null);

  // Load registered appliances
  useEffect(() => {
    const fetchAppliances = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your bill estimate.");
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
          throw new Error(data.message || "Failed to load appliances.");
        }

        setAppliances(data);

        const total = data.reduce((sum, appliance) => {
          const power = Number(appliance.power) || 0;
          const hours = Number(appliance.hoursPerDay) || 0;

          return sum + (power * hours * 30) / 1000;
        }, 0);

        setUnits(total.toFixed(1));
      } catch (err) {
        console.error("Bill estimator error:", err);
        setError(err.message || "Unable to load appliance data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, []);

  // Progressive illustrative tariff calculation
  const calculateAutomaticBill = (consumption) => {
    let amount = 0;

    if (consumption <= 100) {
      amount = consumption * 2.5;
    } else if (consumption <= 200) {
      amount = 100 * 2.5 + (consumption - 100) * 4;
    } else if (consumption <= 400) {
      amount =
        100 * 2.5 +
        100 * 4 +
        (consumption - 200) * 6;
    } else {
      amount =
        100 * 2.5 +
        100 * 4 +
        200 * 6 +
        (consumption - 400) * 8;
    }

    return amount;
  };

  const consumption = Number(units);
  const automaticBill =
    units !== "" && Number.isFinite(consumption) && consumption >= 0
      ? calculateAutomaticBill(consumption)
      : 0;

  // Manual bill calculation
  const calculateBill = (e) => {
    e.preventDefault();

    if (
      units.trim() === "" ||
      !Number.isFinite(consumption) ||
      consumption <= 0
    ) {
      alert("Please enter a valid monthly electricity consumption.");
      return;
    }

    setBill(calculateAutomaticBill(consumption).toFixed(2));
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount).toFixed(2)}`;

  return (
    <div className="bill-page">
      {/* Header */}
      <header className="bill-header">
        <span className="bill-eyebrow">BILL MANAGEMENT</span>
        <h1>Bill Estimator 💰</h1>
        <p>
          Understand your estimated electricity cost and take
          control of your monthly energy expenses.
        </p>
      </header>

      {error && (
        <div className="bill-error" role="alert">
          {error}
        </div>
      )}

      {/* Summary cards */}
      <section className="bill-summary">
        <article className="bill-summary-card">
          <div className="bill-card-icon">⚡</div>
          <span>Monthly Consumption</span>
          <strong>
            {loading ? "..." : `${Number(units || 0).toFixed(1)} kWh`}
          </strong>
          <small>Estimated appliance usage</small>
        </article>

        <article className="bill-summary-card">
          <div className="bill-card-icon">₹</div>
          <span>Estimated Bill</span>
          <strong>
            {loading ? "..." : formatCurrency(automaticBill)}
          </strong>
          <small>Estimated monthly cost</small>
        </article>

        <article className="bill-summary-card">
          <div className="bill-card-icon">🏠</div>
          <span>Total Appliances</span>
          <strong>{loading ? "..." : appliances.length}</strong>
          <small>Registered appliances</small>
        </article>

        <article className="bill-summary-card">
          <div className="bill-card-icon">📅</div>
          <span>Billing Period</span>
          <strong>1 Month</strong>
          <small>30-day estimate</small>
        </article>
      </section>

      {/* Calculator and tariff */}
      <section className="bill-main-grid">
        <div className="bill-calculator-card">
          <div className="bill-section-heading">
            <span className="bill-section-icon">🧮</span>
            <div>
              <span className="bill-eyebrow">SMART CALCULATOR</span>
              <h2>Calculate Your Bill</h2>
            </div>
          </div>

          <p className="bill-description">
            Your appliance consumption is loaded automatically.
            Change the units below to calculate a different estimate.
          </p>

          <form onSubmit={calculateBill}>
            <div className="bill-form-group">
              <label htmlFor="monthly-units">
                Monthly Electricity Consumption
              </label>

              <div className="bill-input-wrapper">
                <input
                  id="monthly-units"
                  type="number"
                  min="0.1"
                  step="0.1"
                  placeholder="Enter monthly units"
                  value={units}
                  onChange={(e) => {
                    setUnits(e.target.value);
                    setBill(null);
                  }}
                  required
                />
                <span>kWh / Units</span>
              </div>

              <small>
                1 unit of electricity is approximately 1 kWh.
              </small>
            </div>

            <button
              type="submit"
              className="bill-calculate-button"
              disabled={loading}
            >
              Calculate My Bill <span>→</span>
            </button>
          </form>

          {bill !== null && (
            <div className="bill-result">
              <span className="bill-result-label">
                YOUR CALCULATED ESTIMATE
              </span>
              <h3>{formatCurrency(bill)}</h3>
              <p>
                Estimated monthly cost for {consumption.toFixed(1)} units.
              </p>
            </div>
          )}
        </div>

        <div className="bill-tariff-card">
          <span className="bill-eyebrow">COST BREAKDOWN</span>
          <h2>Illustrative Tariff Slabs</h2>
          <p className="bill-description">
            Example per-unit rates used in this project.
          </p>

          <div className="bill-tariff-row">
            <div>
              <strong>0 – 100 units</strong>
              <small>First slab</small>
            </div>
            <strong>₹2.50 <small>/ unit</small></strong>
          </div>

          <div className="bill-tariff-row">
            <div>
              <strong>101 – 200 units</strong>
              <small>Second slab</small>
            </div>
            <strong>₹4.00 <small>/ unit</small></strong>
          </div>

          <div className="bill-tariff-row">
            <div>
              <strong>201 – 400 units</strong>
              <small>Third slab</small>
            </div>
            <strong>₹6.00 <small>/ unit</small></strong>
          </div>

          <div className="bill-tariff-row">
            <div>
              <strong>Above 400 units</strong>
              <small>Additional consumption</small>
            </div>
            <strong>₹8.00 <small>/ unit</small></strong>
          </div>

          <div className="bill-tariff-note">
            These are progressive example rates for the EcoWatt
            project, not an official electricity tariff.
          </div>
        </div>
      </section>

      {/* Bill overview */}
      <section className="bill-breakdown-card">
        <div className="bill-breakdown-heading">
          <div>
            <span className="bill-eyebrow">MONTHLY OVERVIEW</span>
            <h2>Your Bill Summary</h2>
          </div>
          <span className="bill-summary-icon">📊</span>
        </div>

        <div className="bill-breakdown-grid">
          <div>
            <span>Total Consumption</span>
            <strong>{Number(units || 0).toFixed(1)} kWh</strong>
          </div>

          <div>
            <span>Estimated Energy Cost</span>
            <strong>{formatCurrency(automaticBill)}</strong>
          </div>

          <div>
            <span>Billing Period</span>
            <strong>30 Days</strong>
          </div>
        </div>
      </section>

      {/* Saving tip */}
      <section className="bill-saving-tip">
        <div className="bill-saving-icon">💡</div>
        <div>
          <span className="bill-eyebrow">SMART ENERGY TIP</span>
          <h2>Save More Energy, Spend Less</h2>
          <p>
            Reducing the usage of high-power appliances such as
            air conditioners and water heaters can help lower your
            monthly electricity consumption and estimated bill.
          </p>
        </div>
      </section>

      <p className="bill-disclaimer">
        Note: This is a simulated bill estimate based on your
        registered appliance usage and illustrative tariff slabs.
        Actual electricity bills may differ depending on your
        electricity provider, tariff category, applicable charges
        and billing rules. This is not a live utility bill.
      </p>
    </div>
  );
}

export default BillEstimator;
