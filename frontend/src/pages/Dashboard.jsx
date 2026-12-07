import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Clock, CheckCircle, CalendarDays, PlusCircle, Search, CalendarPlus } from "lucide-react";
import { getMyApplications, getMyConsultations } from "../services/api";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    let active = true;
    Promise.all([getMyApplications(), getMyConsultations()])
      .then(([apps, consultations]) => {
        if (!active) return;
        setApplications(apps);
        setBookings(consultations);
      })
      .catch((err) => { if (active) setError(err.message || "Unable to load dashboard."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const completed = applications.filter((item) => ["Completed", "Approved", "Rejected"].includes(item.status)).length;
  const upcoming = bookings.filter((item) => !["Declined", "Cancelled"].includes(item.status) && new Date(`${item.date}T${item.time}:00`) >= new Date());

  const fmt = (value) => value ? new Date(value).toLocaleDateString() : "—";
  return (
    <div className="container section">
      <div className="dashboard-header">
        <div><span className="dashboard-label">MY DASHBOARD</span><h1>Welcome, {user?.firstName || "User"}!</h1><p>Manage your visa applications and consultation bookings.</p></div>
        <Link to="/apply" className="primary-btn"><PlusCircle size={18}/> New Application</Link>
      </div>
      {error && <div className="form-error" role="alert">{error}</div>}
      {loading ? <p>Loading your dashboard...</p> : <>
        <div className="dashboard-stats">
          <div className="stat-card"><FileText size={28}/><h2>{applications.length}</h2><p>Total Applications</p></div>
          <div className="stat-card"><Clock size={28}/><h2>{applications.length-completed}</h2><p>Pending Applications</p></div>
          <div className="stat-card"><CheckCircle size={28}/><h2>{completed}</h2><p>Completed Applications</p></div>
          <div className="stat-card"><CalendarDays size={28}/><h2>{upcoming.length}</h2><p>Upcoming Consultations</p></div>
        </div>
        <div className="dashboard-section">
          <div className="dashboard-section-heading"><h2>Quick Actions</h2></div>
          <div className="dashboard-quick-actions">
            <Link to="/apply" className="dashboard-action-card"><PlusCircle size={27}/><h3>Apply for Visa</h3><p>Start a new application.</p></Link>
            <Link to="/track" className="dashboard-action-card"><Search size={27}/><h3>Track Application</h3><p>Check your application status.</p></Link>
            <Link to="/consultation" className="dashboard-action-card"><CalendarPlus size={27}/><h3>Book Consultation</h3><p>Schedule an appointment.</p></Link>
          </div>
        </div>
        <div className="dashboard-section" id="my-applications">
          <div className="dashboard-section-heading"><h2>My Applications</h2></div>
          {applications.length ? <div className="dashboard-list">{applications.map((item) => <div className="dashboard-list-item" key={item._id || item.applicationId}><div><h3>{item.country}</h3><p>{item.visaType} Visa</p><small>{item.applicationId} · {fmt(item.createdAt)}</small></div><div className="dashboard-item-actions"><span className="status-label">{item.status}</span><Link to="/track" state={{applicationId:item.applicationId}}>Track</Link></div></div>)}</div> : <div className="empty-state"><FileText size={34}/><h3>No Applications Yet</h3><p>Your submitted applications will appear here.</p><Link to="/apply" className="primary-btn">Start Application</Link></div>}
        </div>
        <div className="dashboard-section"><div className="dashboard-section-heading"><h2>My Consultations</h2><Link to="/consultation">Book Consultation</Link></div>
          {bookings.length ? <div className="dashboard-list">{bookings.map((item)=><div className="dashboard-list-item" key={item._id}><div><h3>{item.country} Consultation</h3><p>{item.visaType} Visa · {item.date} at {item.time}</p></div><span className="status-label">{item.status}</span></div>)}</div> : <p>No consultation requests yet.</p>}
        </div>
      </>}
    </div>
  );
}
export default Dashboard;
