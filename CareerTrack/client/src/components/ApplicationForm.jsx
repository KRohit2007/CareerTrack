import { useState } from "react";

const statuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function validateAppliedDate(value) {
  if (!value) return "Applied date is required.";

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!datePattern.test(value)) return "Applied date must be a valid date.";

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return "Applied date must be a valid date.";
  }

  if (value > getTodayDate()) return "Applied date cannot be a future date.";
  return "";
}

export default function ApplicationForm({ initialValues, onSubmit, submitLabel = "Save application" }) {
  const [form, setForm] = useState({
    company: initialValues?.company || "",
    role: initialValues?.role || "",
    location: initialValues?.location || "",
    status: initialValues?.status || "Applied",
    appliedDate: initialValues?.appliedDate ? initialValues.appliedDate.slice(0, 10) : getTodayDate(),
    jobUrl: initialValues?.jobUrl || "",
    notes: initialValues?.notes || ""
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and job role are required.");
      return;
    }
    const dateError = validateAppliedDate(form.appliedDate);
    if (dateError) {
      setError(dateError);
      return;
    }
    try {
      setSaving(true);
      await onSubmit({ ...form, company: form.company.trim(), role: form.role.trim() });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {error && <div className="alert error-alert">{error}</div>}
      <div className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={update} placeholder="e.g. Frigga Cloud" maxLength="100" required /></label>
        <label>Job role *<input name="role" value={form.role} onChange={update} placeholder="e.g. Software Developer Intern" maxLength="100" required /></label>
        <label>Location<input name="location" value={form.location} onChange={update} placeholder="e.g. Remote / Hyderabad" maxLength="100" /></label>
        <label>Application status<select name="status" value={form.status} onChange={update}>{statuses.map(status => <option key={status}>{status}</option>)}</select></label>
        <label>Applied date *<input type="date" name="appliedDate" value={form.appliedDate} onChange={update} max={getTodayDate()} required /></label>
        <label>Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={update} placeholder="https://..." /></label>
      </div>
      <label className="full-label">Notes<textarea name="notes" value={form.notes} onChange={update} rows="4" maxLength="1000" placeholder="Interview details, contact person, next steps..." /></label>
      <div className="form-actions"><button className="primary-button" disabled={saving}>{saving ? "Saving..." : submitLabel}</button></div>
    </form>
  );
}
