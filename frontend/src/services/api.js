// Central API request helper

const API_BASE = "http://localhost:5000/api";

export async function apiRequest(endpoint, method = "GET", body, token) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : null,
  });

  return res.json();
}
