
import { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  "https://i59iu9bln4.execute-api.ap-southeast-2.amazonaws.com/dev";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Open"
};

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  async function loadIncidents() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load incidents");
      }

      setIncidents(data.incidents || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIncidents();
  }, []);

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setShowModal(true);
  }

  function openEditModal(incident) {
    setEditingId(incident.incidentId);
    setForm({
      title: incident.title || "",
      description: incident.description || "",
      priority: incident.priority || "Medium",
      status: incident.status || "Open"
    });
    setMessage("");
    setShowModal(true);
  }

  async function saveIncident(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    const isEditing = Boolean(editingId);

    const payload = isEditing
      ? { ...form, incidentId: editingId }
      : {
          title: form.title,
          description: form.description,
          priority: form.priority
        };

    try {
      const response = await fetch(API_URL, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Operation failed");
      }

      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);
      setMessage(
        isEditing
          ? "Incident updated successfully."
          : "Incident created successfully."
      );

      await loadIncidents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteIncident(incident) {
    const confirmed = window.confirm(
      `Delete incident ${incident.incidentId} - ${incident.title}?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          incidentId: incident.incidentId
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      setMessage("Incident deleted successfully.");
      await loadIncidents();
    } catch (err) {
      setError(err.message);
    }
  }

  const openCount = incidents.filter(
    i => i.status === "Open"
  ).length;

  const progressCount = incidents.filter(
    i => i.status === "In Progress"
  ).length;

  const resolvedCount = incidents.filter(
    i => i.status === "Resolved"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Cloud<span>Desk.</span></div>
        <div className="nav-title">Workspace</div>
        <div className="nav-item active">▦ Dashboard</div>
        <div className="nav-item">▤ Incidents</div>
        <div className="nav-title">Management</div>
        <div className="nav-item">⚙ Settings</div>
        <div className="nav-item">☁ AWS Services</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Incident Dashboard</h1>
            <p className="subtitle">
              Monitor and manage your IT operations
            </p>
          </div>
          <div className="profile">Cloud Operations Team</div>
        </header>

        <section className="stats">
          <div className="card blue">
            <h3>Total Incidents</h3>
            <h2>{incidents.length}</h2>
          </div>
          <div className="card orange">
            <h3>Open Incidents</h3>
            <h2>{openCount}</h2>
          </div>
          <div className="card purple">
            <h3>In Progress</h3>
            <h2>{progressCount}</h2>
          </div>
          <div className="card green">
            <h3>Resolved</h3>
            <h2>{resolvedCount}</h2>
          </div>
        </section>

        <section className="table-section">
          <div className="table-heading">
            <h2>Recent Incidents</h2>

            <div className="table-actions">
              <button
                className="secondary-btn"
                onClick={loadIncidents}
                disabled={loading}
              >
                ↻ Refresh
              </button>

              <button onClick={openCreateModal}>
                + Create Incident
              </button>
            </div>
          </div>

          {message && <div className="notice">{message}</div>}
          {error && <div className="error-notice">{error}</div>}

          {loading ? (
            <p>Loading incidents...</p>
          ) : incidents.length === 0 ? (
            <p>No incidents found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Incident ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {incidents.map(incident => (
                  <tr key={incident.incidentId}>
                    <td>{incident.incidentId}</td>
                    <td>{incident.title}</td>
                    <td>
                      <span className={`priority ${incident.priority?.toLowerCase()}`}>
                        {incident.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`status ${incident.status?.toLowerCase().replaceAll(" ", "-")}`}>
                        {incident.status}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          className="edit-btn"
                          onClick={() => openEditModal(incident)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => deleteIncident(incident)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={e => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div className="modal">
            <div className="modal-heading">
              <div>
                <h2>
                  {editingId ? "Update Incident" : "Create New Incident"}
                </h2>
                <p>Enter the incident details below.</p>
              </div>

              <button
                className="close-btn"
                type="button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={saveIncident}>
              <label>Incident Title</label>
              <input
                type="text"
                placeholder="e.g. EC2 Server Down"
                value={form.title}
                onChange={e =>
                  setForm({ ...form, title: e.target.value })
                }
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Describe the incident..."
                value={form.description}
                onChange={e =>
                  setForm({ ...form, description: e.target.value })
                }
                required
              />

              <label>Priority</label>
              <select
                value={form.priority}
                onChange={e =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              {editingId && (
                <>
                  <label>Incident Status</label>
                  <select
                    value={form.status}
                    onChange={e =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" disabled={submitting}>
                  {submitting
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Incident"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
