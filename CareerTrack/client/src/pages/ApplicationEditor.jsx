import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ApplicationForm from "../components/ApplicationForm.jsx";
import { apiRequest } from "../services/api.js";

export default function ApplicationEditor({ mode }) {
  const editing = mode === "edit";
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!editing) return;
    apiRequest(`/applications/${id}`)
      .then(setApplication)
      .catch(err => setLoadError(err.message))
      .finally(() => setLoading(false));
  }, [id, editing]);

  async function save(values) {
    await apiRequest(editing ? `/applications/${id}` : "/applications", {
      method: editing ? "PUT" : "POST",
      body: JSON.stringify(values)
    });
    navigate("/applications");
  }

  return (
    <div>
      <Link to="/applications" className="back-link"><ArrowLeft size={16} /> Back to applications</Link>
      <div className="page-heading editor-heading"><div><span className="eyebrow">APPLICATION DETAILS</span><h1>{editing ? "Edit application" : "Add application"}</h1><p>{editing ? "Update the details and current status." : "Add a new opportunity to your tracker."}</p></div></div>
      {loading ? <div className="table-card empty-state">Loading application...</div> : loadError ? <div className="alert error-alert">{loadError}</div> : <ApplicationForm key={application?._id || "new"} initialValues={application} onSubmit={save} submitLabel={editing ? "Save changes" : "Add application"} />}
    </div>
  );
}
