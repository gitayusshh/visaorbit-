import { useEffect, useState } from "react";
import { Search, RefreshCw, Users as UsersIcon, Mail } from "lucide-react";
import { getAdminUsers } from "../services/api";

function Users() {
  const [users,setUsers]=useState([]);
  const [search,setSearch]=useState("");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const load=()=>{setLoading(true);setError("");getAdminUsers().then(setUsers).catch(e=>setError(e.message)).finally(()=>setLoading(false));};
  useEffect(load,[]);
  const filtered=users.filter(u=>`${u.firstName} ${u.lastName} ${u.email} ${u.username}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="container section">
    <div className="section-heading"><span>ADMINISTRATION</span><h2>Registered Users</h2><p>Accounts registered in the VisaConnect database.</p></div>
    <div className="users-toolbar"><div className="search-box"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, email or username"/></div><button className="outline-btn" onClick={load} disabled={loading}><RefreshCw size={17}/>Refresh</button></div>
    {loading?<p>Loading users...</p>:error?<div className="form-error">{error}</div>:<><p className="users-result-count">{filtered.length} registered users</p><div className="users-grid">{filtered.map(u=><div className="user-profile-card" key={u._id}><div className="auth-icon"><UsersIcon size={26}/></div><h3>{u.firstName} {u.lastName}</h3><p className="user-profile-email"><Mail size={15}/>{u.email}</p><span>{u.username} · {u.role}</span></div>)}</div></>}
  </div>;
}
export default Users;
