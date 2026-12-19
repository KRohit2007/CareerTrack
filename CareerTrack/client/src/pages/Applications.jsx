import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Trash2, Pencil, ExternalLink } from "lucide-react";
import { apiRequest } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadApplications() {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);
      const result = await apiRequest(`/applications?${params.toString()}`);
      setApplications(result);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    const timer = setTimeout(loadApplications, 250);
    return () => clearTimeout(timer);
  }, [search, status]);

  async function removeApplication(id) {
    if (!window.confirm("Delete this application? This cannot be undone.")) return;
    try {
      await apiRequest(`/applications/${id}`, { method: "DELETE" });
      setApplications(current => current.filter(item => item._id !== id));
    } catch (err) { setError(err.message); }
  }

  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">YOUR JOB SEARCH</span><h1>Applications</h1><p>Keep every opportunity organized in one place.</p></div><Link className="primary-button button-link" to="/applications/new"><Plus size={17} /> Add application</Link></div>
      <div className="filters-card"><div className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search company or role..." /></div><select value={status} onChange={event => setStatus(event.target.value)}><option value="">All statuses</option>{["Applied", "Shortlisted", "Interview", "Selected", "Rejected"].map(value => <option key={value}>{value}</option>)}</select></div>
      {error && <div className="alert error-alert">{error}</div>}
      <div className="table-card">
        {loading ? <div className="empty-state">Loading applications...</div> : applications.length === 0 ? <div className="empty-state"><h3>No applications found</h3><p>Try changing your search or add a new application.</p><Link className="primary-button button-link" to="/applications/new">Add application</Link></div> : <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>LOCATION</th><th>DATE APPLIED</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{applications.map(item => <tr key={item._id}><td><strong>{item.company}</strong><span className="table-subtitle">{item.role}</span></td><td>{item.location || "—"}</td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={item.status} /></td><td><div className="action-group"><Link title="Edit" className="icon-button" to={`/applications/${item._id}/edit`}><Pencil size={16} /></Link>{item.jobUrl && <a title="Job link" className="icon-button" href={item.jobUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} /></a>}<button title="Delete" className="icon-button danger-icon" onClick={() => removeApplication(item._id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div>}
      </div>
      <p className="result-count">Showing {applications.length} application{applications.length === 1 ? "" : "s"}</p>
    </div>
  );
}
