import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await apiRequest(`/auth/${isRegister ? "register" : "login"}`, {
        method: "POST", body: JSON.stringify(form)
      });
      saveSession(result);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration"><div className="auth-brand"><BriefcaseBusiness /> CareerTrack</div><div className="auth-message"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h1>Make every opportunity count.</h1><p>One clear view of your job search. Keep your applications organized and your next move in focus.</p><div className="auth-mini-stats"><div><strong>Track</strong><span>Every application</span></div><div><strong>Prepare</strong><span>For every interview</span></div><div><strong>Grow</strong><span>One step at a time</span></div></div></div></div>
      <div className="auth-panel"><form className="auth-card" onSubmit={handleSubmit}><span className="eyebrow">{isRegister ? "GET STARTED" : "WELCOME BACK"}</span><h2>{isRegister ? "Create your account" : "Sign in to CareerTrack"}</h2><p className="muted">{isRegister ? "Start organizing your career opportunities." : "Continue managing your applications."}</p>
        {error && <div className="alert error-alert">{error}</div>}
        {isRegister && <label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" maxLength="60" required /></label>}
        <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder={isRegister ? "At least 8 characters" : "Enter your password"} minLength={isRegister ? 8 : 1} required /></label>
        <button className="primary-button auth-submit" disabled={loading}>{loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}</button>
        <p className="auth-switch">{isRegister ? "Already have an account?" : "New to CareerTrack?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
      </form></div>
    </div>
  );
}
