const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("careertrack_token");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem("careertrack_token");
      localStorage.removeItem("careertrack_user");
      window.dispatchEvent(new Event("careertrack:unauthorized"));
    }
    throw new Error(data.message || "Request failed. Please try again.");
  }
  return data;
}
