import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, Plus, XCircle } from "lucide-react";
import { apiRequest } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/applications")
      .then(setApplications)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const count = status => applications.filter(item => item.status === status).length;
  const stats = [
    { label: "Total applications", value: applications.length, icon: BriefcaseBusiness, tone: "blue" },
    { label: "Interviews", value: count("Interview"), icon: CalendarDays, tone: "purple" },
    { label: "Selected", value: count("Selected"), icon: CheckCircle2, tone: "green" },
    { label: "Rejected", value: count("Rejected"), icon: XCircle, tone: "orange" }
  ];

  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p>Here's what's happening with your applications.</p></div><Link className="primary-button button-link" to="/applications/new"><Plus size={17} /> Add application</Link></div>
      {error && <div className="alert error-alert">{error}</div>}
      <div className="stats-grid">{stats.map(item => <div className="stat-card" key={item.label}><div className={`stat-icon ${item.tone}`}><item.icon size={20} /></div><div className="stat-label">{item.label}</div><div className="stat-value">{loading ? "—" : item.value}</div></div>)}</div>
      <div className="section-heading"><div><h2>Recent applications</h2><p>Your latest career opportunities</p></div><Link className="text-link" to="/applications">View all <ArrowUpRight size={15} /></Link></div>
      <div className="table-card">
        {loading ? <div className="empty-state">Loading applications...</div> : applications.length === 0 ? <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness /></div><h3>Your tracker is ready</h3><p>Add your first job or internship application to get started.</p><Link className="primary-button button-link" to="/applications/new">Add first application</Link></div> : <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th></th></tr></thead><tbody>{applications.slice(0, 6).map(item => <tr key={item._id}><td><strong>{item.company}</strong><span className="table-subtitle">{item.role}</span></td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={item.status} /></td><td><Link className="row-link" to={`/applications/${item._id}/edit`}>View</Link></td></tr>)}</tbody></table></div>}
      </div>
      <div className="tip-card"><div className="tip-icon"><Clock3 /></div><div><strong>Keep your momentum going</strong><p>Update application statuses after every recruiter response so your dashboard stays accurate.</p></div></div>
    </div>
  );
}
