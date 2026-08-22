const API_BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('lifeflow_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }
  return data;
};

export const api = {
  // --- Auth ---
  register: (userData) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    }).then(handleResponse),

  login: (credentials) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    }).then(handleResponse),

  quickLogin: (role) =>
    fetch(`${API_BASE}/auth/quick-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    }).then(handleResponse),

  getMe: () =>
    fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders()
    }).then(handleResponse),

  updateProfile: (profileData) =>
    fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(profileData)
    }).then(handleResponse),

  // --- Public Stats & Analytics ---
  getPublicStats: () =>
    fetch(`${API_BASE}/stats/public`).then(handleResponse),

  getAnalytics: () =>
    fetch(`${API_BASE}/stats/analytics`, {
      headers: getHeaders()
    }).then(handleResponse),

  // --- Inventory (Staff / Admin) ---
  getInventory: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/inventory${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    }).then(handleResponse);
  },

  createInventory: (item) =>
    fetch(`${API_BASE}/inventory`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(item)
    }).then(handleResponse),

  updateInventory: (id, updates) =>
    fetch(`${API_BASE}/inventory/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    }).then(handleResponse),

  deleteInventory: (id) =>
    fetch(`${API_BASE}/inventory/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    }).then(handleResponse),

  // --- Requests ---
  createRequest: (requestData) =>
    fetch(`${API_BASE}/requests`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(requestData)
    }).then(handleResponse),

  getMyRequests: () =>
    fetch(`${API_BASE}/requests/my-requests`, {
      headers: getHeaders()
    }).then(handleResponse),

  getAllRequests: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/requests${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    }).then(handleResponse);
  },

  getRequestById: (id) =>
    fetch(`${API_BASE}/requests/${id}`, {
      headers: getHeaders()
    }).then(handleResponse),

  updateRequestStatus: (id, updateData) =>
    fetch(`${API_BASE}/requests/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updateData)
    }).then(handleResponse),

  // --- Donors ---
  getDonorDashboard: () =>
    fetch(`${API_BASE}/donors/dashboard`, {
      headers: getHeaders()
    }).then(handleResponse),

  getDonationHistory: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/donors/history${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    }).then(handleResponse);
  },

  recordDonation: (donationData) =>
    fetch(`${API_BASE}/donors/record`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(donationData)
    }).then(handleResponse),

  // --- Users (Admin) ---
  getUsers: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/users${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    }).then(handleResponse);
  },

  createUser: (userData) =>
    fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData)
    }).then(handleResponse),

  updateUser: (id, updates) =>
    fetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    }).then(handleResponse),

  deleteUser: (id) =>
    fetch(`${API_BASE}/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    }).then(handleResponse),

  // --- Camps ---
  getCamps: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/camps${query ? `?${query}` : ''}`).then(handleResponse);
  },

  createCamp: (campData) =>
    fetch(`${API_BASE}/camps`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(campData)
    }).then(handleResponse),

  deleteCamp: (id) =>
    fetch(`${API_BASE}/camps/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    }).then(handleResponse),

  // --- Audit Logs ---
  getAuditLogs: () =>
    fetch(`${API_BASE}/audit-logs`, {
      headers: getHeaders()
    }).then(handleResponse)
};
