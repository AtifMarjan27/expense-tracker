const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


function getAuthToken() {
  return localStorage.getItem("token");
}


async function apiGet(endpoint) {
  const token = getAuthToken();
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
  if (!res.ok) throw new Error(`GET ${endpoint} failed`);
  return res.json();
}


async function apiPost(endpoint, data) {
  const token = getAuthToken();
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`POST ${endpoint} failed`);
  return res.json();
}


async function apiDelete(endpoint) {
  const token = getAuthToken();
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "DELETE",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
  if (!res.ok) throw new Error(`DELETE ${endpoint} failed`);
  return res.json();
}


export const IncomeAPI = {
  getAll: () => apiGet("/income/get"),
  create: (data) => apiPost("/income/add", data),
  delete: (id) => apiDelete(`/income/delete/${id}`), 
};


export const ExpenseAPI = {
  getAll: () => apiGet("/expense/get"),
  create: (data) => apiPost("/expense/add", data),
  delete: (id) => apiDelete(`/expense/delete/${id}`),
};


export const DashboardAPI = {
  dashboardData: () => apiGet("/expense/ex"),
};
