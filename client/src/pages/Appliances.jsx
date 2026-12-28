
import { useEffect, useState } from "react";
import "./Appliances.css";

function Appliances() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    power: "",
    hours: "",
    days: "30",
  });

  const resetForm = () => {
    setForm({
      name: "",
      power: "",
      hours: "",
      days: "30",
    });
    setEditingId(null);
  };

  // Load appliances from MongoDB
  const fetchAppliances = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/appliances",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to load appliances.");
        return;
      }

      setAppliances(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch appliances error:", error);
      alert("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppliances();
  }, []);

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // Add or update an appliance
  const saveAppliance = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      form.power === "" ||
      form.hours === "" ||
      form.days === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const power = Number(form.power);
    const hours = Number(form.hours);
    const days = Number(form.days);

    if (
      !Number.isFinite(power) ||
      !Number.isFinite(hours) ||
      !Number.isFinite(days) ||
      power <= 0 ||
      hours < 0 ||
      hours > 24 ||
      days < 1 ||
      days > 31
    ) {
      alert("Please enter valid appliance details.");
      return;
    }

    try {
      setAdding(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const applianceData = {
        name: form.name.trim(),
        category: "General",
        power,
        hoursPerDay: hours,
        daysPerMonth: days,
      };

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing
          ? `http://localhost:5000/api/appliances/${editingId}`
          : "http://localhost:5000/api/appliances",
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(
            isEditing
              ? applianceData
              : { ...applianceData, status: "OFF" }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            (isEditing
              ? "Failed to update appliance."
              : "Failed to add appliance.")
        );
        return;
      }

      if (isEditing) {
        setAppliances((previous) =>
          previous.map((item) =>
            item._id === editingId ? data.appliance : item
          )
        );
        alert("Appliance updated successfully!");
      } else {
        setAppliances((previous) => [
          ...previous,
          data.appliance,
        ]);
        alert("Appliance added successfully!");
      }

      resetForm();
    } catch (error) {
      console.error("Save appliance error:", error);
      alert("Unable to connect to the server.");
    } finally {
      setAdding(false);
    }
  };

  // Edit appliance
  const editAppliance = (appliance) => {
    setEditingId(appliance._id);

    setForm({
      name: appliance.name || "",
      power: String(appliance.power ?? ""),
      hours: String(appliance.hoursPerDay ?? ""),
      days: String(appliance.daysPerMonth ?? 30),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Turn appliance ON or OFF
  const toggleStatus = async (appliance) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const newStatus =
        appliance.status === "ON" ? "OFF" : "ON";

      const response = await fetch(
        `http://localhost:5000/api/appliances/${appliance._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update appliance status.");
        return;
      }

      setAppliances((previous) =>
        previous.map((item) =>
          item._id === appliance._id ? data.appliance : item
        )
      );
    } catch (error) {
      console.error("Status update error:", error);
      alert("Unable to connect to the server.");
    }
  };

  // Delete appliance
  const deleteAppliance = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appliance?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/appliances/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to delete appliance.");
        return;
      }

      setAppliances((previous) =>
        previous.filter((item) => item._id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      alert("Appliance deleted successfully!");
    } catch (error) {
      console.error("Delete appliance error:", error);
      alert("Unable to connect to the server.");
    }
  };

  // Monthly energy consumption in kWh
  const calculateEnergy = (appliance) => {
    const power = Number(appliance.power) || 0;
    const hours = Number(appliance.hoursPerDay) || 0;
    const days = Number(appliance.daysPerMonth) || 30;

    return (power * hours * days) / 1000;
  };

  const totalEnergy = appliances.reduce(
    (total, appliance) => total + calculateEnergy(appliance),
    0
  );

  const activeAppliances = appliances.filter(
    (appliance) => appliance.status === "ON"
  ).length;

  const averageEnergy =
    appliances.length > 0
      ? totalEnergy / appliances.length
      : 0;

  return (
    <main className="appliances-page">
      <div className="appliances-container">
        {/* Page heading */}
        <header className="appliances-header">
          <div>
            <span className="appliances-eyebrow">
              ENERGY MANAGEMENT
            </span>

            <h1>My Appliances <span>⚡</span></h1>

            <p>
              Manage your household appliances and understand
              how much energy they consume.
            </p>
          </div>

          <div className="appliances-header-icon">🏠</div>
        </header>

        {/* Summary cards */}
        <section className="appliances-summary">
          <article className="appliances-summary-card">
            <div className="summary-icon energy-icon">⚡</div>
            <div>
              <p>Total Monthly Energy</p>
              <h2>{totalEnergy.toFixed(1)} <small>kWh</small></h2>
              <span>Estimated consumption</span>
            </div>
          </article>

          <article className="appliances-summary-card">
            <div className="summary-icon active-icon">🔌</div>
            <div>
              <p>Active Appliances</p>
              <h2>{activeAppliances} <small>/ {appliances.length}</small></h2>
              <span>Currently switched ON</span>
            </div>
          </article>

          <article className="appliances-summary-card">
            <div className="summary-icon average-icon">📊</div>
            <div>
              <p>Average Consumption</p>
              <h2>{averageEnergy.toFixed(1)} <small>kWh</small></h2>
              <span>Per registered appliance</span>
            </div>
          </article>
        </section>

        {/* Add / edit form */}
        <section className="appliances-panel" id="appliance-form">
          <div className="appliances-section-heading">
            <div>
              <span className="appliances-section-label">
                APPLIANCE DETAILS
              </span>
              <h2>{editingId ? "Edit Appliance" : "Add New Appliance"}</h2>
              <p>
                {editingId
                  ? "Update the details of your appliance."
                  : "Enter the details below to track energy consumption."}
              </p>
            </div>

            <div className="form-heading-icon">
              {editingId ? "✏️" : "➕"}
            </div>
          </div>

          <form className="appliances-form" onSubmit={saveAppliance}>
            <div className="appliance-field">
              <label htmlFor="appliance-name">Appliance Name</label>
              <input
                id="appliance-name"
                type="text"
                name="name"
                placeholder="e.g. Washing Machine"
                value={form.name}
                onChange={handleChange}
                maxLength={80}
                required
              />
            </div>

            <div className="appliance-field">
              <label htmlFor="appliance-power">Power Rating (Watts)</label>
              <input
                id="appliance-power"
                type="number"
                name="power"
                placeholder="e.g. 1000"
                min="1"
                step="any"
                value={form.power}
                onChange={handleChange}
                required
              />
            </div>

            <div className="appliance-field">
              <label htmlFor="appliance-hours">Hours Used Per Day</label>
              <input
                id="appliance-hours"
                type="number"
                name="hours"
                placeholder="e.g. 4"
                min="0"
                max="24"
                step="any"
                value={form.hours}
                onChange={handleChange}
                required
              />
            </div>

            <div className="appliance-field">
              <label htmlFor="appliance-days">Days Used Per Month</label>
              <input
                id="appliance-days"
                type="number"
                name="days"
                min="1"
                max="31"
                value={form.days}
                onChange={handleChange}
                required
              />
            </div>

            <div className="appliances-form-actions">
              <button
                type="submit"
                className="appliances-primary-btn"
                disabled={adding}
              >
                {adding
                  ? "Saving..."
                  : editingId
                  ? "Save Changes"
                  : "+ Add Appliance"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="appliances-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Appliance list */}
        <section className="appliances-list-section">
          <div className="appliances-list-heading">
            <div>
              <span className="appliances-section-label">
                YOUR HOUSEHOLD
              </span>
              <h2>Your Appliances</h2>
              <p>
                {loading
                  ? "Loading your appliances..."
                  : `${appliances.length} appliance${appliances.length === 1 ? "" : "s"} registered`}
              </p>
            </div>

            <span className="appliances-count">
              {appliances.length} Total
            </span>
          </div>

          {loading && (
            <div className="appliances-message">
              <div className="appliances-spinner" />
              <p>Loading your appliances...</p>
            </div>
          )}

          {!loading && appliances.length === 0 && (
            <div className="appliances-empty">
              <div>🔌</div>
              <h3>No appliances added yet</h3>
              <p>
                Add your first appliance using the form above
                to start tracking your energy usage.
              </p>
            </div>
          )}

          {!loading && appliances.length > 0 && (
            <div className="appliances-card-grid">
              {appliances.map((appliance) => {
                const isOn = appliance.status === "ON";

                return (
                  <article
                    className="appliance-item-card"
                    key={appliance._id}
                  >
                    <div className="appliance-item-top">
                      <div className="appliance-item-icon">⚡</div>

                      <span
                        className={`appliance-status ${
                          isOn ? "status-on" : "status-off"
                        }`}
                      >
                        <span />
                        {isOn ? "ON" : "OFF"}
                      </span>
                    </div>

                    <h3>{appliance.name}</h3>

                    <p className="appliance-item-specs">
                      {appliance.power} W
                      <span>•</span>
                      {appliance.hoursPerDay} hrs/day
                    </p>

                    <p className="appliance-item-days">
                      {appliance.daysPerMonth || 30} days per month
                    </p>

                    <div className="appliance-energy-box">
                      <span>Monthly Energy Usage</span>
                      <strong>
                        {calculateEnergy(appliance).toFixed(1)}
                        <small> kWh</small>
                      </strong>
                    </div>

                    <div className="appliance-item-actions">
                      <button
                        type="button"
                        className={`appliance-toggle-btn ${
                          isOn ? "toggle-active" : ""
                        }`}
                        onClick={() => toggleStatus(appliance)}
                      >
                        {isOn ? "Turn OFF" : "Turn ON"}
                      </button>

                      <button
                        type="button"
                        className="appliance-edit-btn"
                        onClick={() => editAppliance(appliance)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="appliance-delete-btn"
                        onClick={() => deleteAppliance(appliance._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <div className="appliances-note">
          <span>💡</span>
          <p>
            <strong>Energy-saving tip:</strong> Switch off appliances
            when they are not in use. Small changes can help reduce
            your monthly electricity consumption.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Appliances;
