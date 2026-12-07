import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAdminStats,
  getAdminApplications,
  getAdminConsultations,
  getAdminMessages,
  updateApplicationStatus,
  updateConsultationStatus,
} from "../services/api";

const statuses = [
  "Submitted",
  "Documents Verification",
  "Documents Verified",
  "Under Review",
  "Approved",
  "Rejected",
  "Completed",
];
function Admin() {
  const [stats, setStats] = useState(null),
    [applications, setApplications] = useState([]),
    [consultations, setConsultations] = useState([]),
    [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [busy, setBusy] = useState("");
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [s, a, c, m] = await Promise.all([
        getAdminStats(),
        getAdminApplications(),
        getAdminConsultations(),
        getAdminMessages(),
      ]);
      setStats(s);
      setApplications(a);
      setConsultations(c);
      setMessages(m);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const changeApp = async (id, status) => {
    setBusy(id);
    try {
      await updateApplicationStatus(id, { status });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  };
  const changeBooking = async (id, status) => {
    setBusy(id);
    try {
      await updateConsultationStatus(id, status);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  };
  return (
    <div className="container section">
      <div className="section-heading">
        <span>ADMIN PANEL</span>
        <h2>VisaConnect Administration</h2>
        <p>
          Review registered users, applications, consultation requests and
          contact messages.
        </p>
        <Link to="/users">View Registered Users</Link>
      </div>
      {error && <div className="form-error">{error}</div>}
      {loading ? (
        <p>Loading admin data...</p>
      ) : (
        <>
          <div className="dashboard-stats">
            {Object.entries({
              Users: stats?.users,
              Applications: stats?.applications,
              "Pending Applications": stats?.pendingApplications,
              Consultations: stats?.consultations,
              "Pending Consultations": stats?.pendingConsultations,
              Messages: stats?.messages,
            }).map(([label, value]) => (
              <div className="stat-card" key={label}>
                <h2>{value ?? 0}</h2>
                <p>{label}</p>
              </div>
            ))}
          </div>
          <div className="dashboard-section">
            <h2>Visa Applications</h2>
            {applications.length ? (
              applications.map((a) => (
                <div className="dashboard-list-item" key={a._id}>
                  <div>
                    <h3>
                      {a.applicationId} · {a.fullName}
                    </h3>
                    <p>
                      {a.country} · {a.visaType} · {a.email}
                    </p>
                    <small>{a.status}</small>
                  </div>
                  <select
                    aria-label={`Update ${a.applicationId} status`}
                    value={a.status}
                    disabled={busy === a._id}
                    onChange={(e) => changeApp(a._id, e.target.value)}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              ))
            ) : (
              <p>No applications submitted yet.</p>
            )}
          </div>
          <div className="dashboard-section">
            <h2>Consultation Requests</h2>
            {consultations.length ? (
              consultations.map((c) => (
                <div className="dashboard-list-item" key={c._id}>
                  <div>
                    <h3>
                      {c.fullName} · {c.country}
                    </h3>
                    <p>
                      {c.visaType} · {c.date} at {c.time} · {c.mode}
                    </p>
                    <small>
                      {c.email} · {c.status}
                    </small>
                  </div>
                  <select
                    value={c.status}
                    disabled={busy === c._id}
                    onChange={(e) => changeBooking(c._id, e.target.value)}
                  >
                    {["Pending", "Confirmed", "Declined", "Cancelled"].map(
                      (s) => (
                        <option key={s}>{s}</option>
                      ),
                    )}
                  </select>
                </div>
              ))
            ) : (
              <p>No consultation requests yet.</p>
            )}
          </div>
          <div className="dashboard-section">
            <h2>Contact Messages</h2>
            {messages.length ? (
              messages.map((m) => (
                <div className="dashboard-list-item" key={m._id}>
                  <div>
                    <h3>{m.subject}</h3>
                    <p>
                      {m.name} · {m.email}
                    </p>
                    <small>{m.message}</small>
                  </div>
                </div>
              ))
            ) : (
              <p>No contact messages yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
export default Admin;
