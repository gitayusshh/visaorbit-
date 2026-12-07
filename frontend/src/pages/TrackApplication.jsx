import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { trackApplications } from "../services/api";

const stages = ["Submitted", "Documents Verification", "Under Review", "Decision / Completed"];
function TrackApplication() {
  const location = useLocation();
  const [query, setQuery] = useState(location.state?.applicationId || "");
  const [results, setResults] = useState([]);
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async (value) => {
    const term = value.trim();
    if (!term) { setError("Enter your application ID."); return; }
    setLoading(true); setError(""); setApplication(null); setResults([]);
    try {
      const items = await trackApplications(term);
      if (!items.length) setError("No application found. Check the application ID.");
      else if (items.length === 1) setApplication(items[0]);
      else setResults(items);
    } catch (err) { setError(err.message || "Unable to search applications."); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (location.state?.applicationId) search(location.state.applicationId);
  }, [location.state?.applicationId]);

  const statusIndex = (status) => {
    if (["Submitted"].includes(status)) return 0;
    if (["Documents Verification","Documents Verified"].includes(status)) return 1;
    if (["Under Review"].includes(status)) return 2;
    return 3;
  };
  return <div className="container section">
    <div className="section-heading"><span>APPLICATION TRACKING</span><h2>Track Your Visa Application</h2><p>Enter the application ID received after submission.</p></div>
    <form className="tracking-search" onSubmit={(e)=>{e.preventDefault();search(query);}}>
      <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Enter application ID" aria-label="Application ID"/>
      <button className="primary-btn" type="submit" disabled={loading}><Search size={18}/>{loading?"Searching...":"Track Application"}</button>
    </form>
    {error && <div className="form-error" role="alert"><AlertCircle size={18}/>{error}</div>}
    {results.length>0 && <div className="tracking-demo-section"><h3>Select your application</h3>{results.map((item)=><button className="tracking-demo-card" key={item._id} onClick={()=>setApplication(item)}><strong>{item.applicationId}</strong><span>{item.fullName}</span><small>{item.country} · {item.visaType}</small></button>)}</div>}
    {application && <div className="tracking-result">
      <div className="tracking-summary"><h3>Application Details</h3><p><strong>Application ID:</strong> {application.applicationId}</p><p><strong>Applicant:</strong> {application.fullName}</p><p><strong>Destination:</strong> {application.country}</p><p><strong>Visa Category:</strong> {application.visaType}</p><p><strong>Submitted:</strong> {application.createdAt?new Date(application.createdAt).toLocaleDateString():"—"}</p><p><strong>Status:</strong> <span className="status-label">{application.status}</span></p></div>
      <div className="tracking-timeline"><h3>Application Progress</h3>{stages.map((stage,index)=><div className="timeline-item" key={stage}><div className={`timeline-icon ${index<=statusIndex(application.status)?"finished":""}`}>{index<=statusIndex(application.status)?<CheckCircle size={20}/>:<Clock size={20}/>}</div><div><h4>{stage}</h4><p>{index<statusIndex(application.status)?"Completed":index===statusIndex(application.status)?application.status:"Pending"}</p></div></div>)}</div>
      <div className="tracking-latest-update"><FileText size={20}/><div><h4>Latest Update</h4><p>{application.latestUpdate || "Your application has been received."}</p></div></div>
    </div>}
  </div>;
}
export default TrackApplication;
