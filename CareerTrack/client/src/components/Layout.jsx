import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, LayoutDashboard, LogOut, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><BriefcaseBusiness size={20} /></span><span>CareerTrack</span></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/applications" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><BriefcaseBusiness size={18} /> Applications</NavLink>
          <NavLink to="/applications/new" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><PlusCircle size={18} /> Add application</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="profile"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><div className="profile-info"><strong>{user?.name}</strong><span>{user?.email}</span></div></div>
          <button className="logout-button" onClick={handleLogout}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>
      <main className="main-area"><header className="topbar"><span>YOUR CAREER WORKSPACE</span><span className="topbar-user">Welcome, {user?.name?.split(" ")[0]}</span></header><div className="page-content"><Outlet /></div></main>
    </div>
  );
}
