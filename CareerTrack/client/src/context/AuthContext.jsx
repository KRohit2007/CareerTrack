import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("careertrack_user")) || null; }
    catch { return null; }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem("careertrack_token");
      if (!token) { setLoading(false); return; }
      try {
        const current = await apiRequest("/auth/me");
        setUser(current);
        localStorage.setItem("careertrack_user", JSON.stringify(current));
      } catch {
        setUser(null);
        localStorage.removeItem("careertrack_user");
        localStorage.removeItem("careertrack_token");
      } finally { setLoading(false); }
    };
    checkSession();

    const handleUnauthorized = () => setUser(null);
    window.addEventListener("careertrack:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("careertrack:unauthorized", handleUnauthorized);
  }, []);

  const saveSession = (data) => {
    localStorage.setItem("careertrack_token", data.token);
    const safeUser = { id: data.id, name: data.name, email: data.email };
    localStorage.setItem("careertrack_user", JSON.stringify(safeUser));
    setUser(safeUser);
  };

  const logout = () => {
    localStorage.removeItem("careertrack_token");
    localStorage.removeItem("careertrack_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, saveSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
