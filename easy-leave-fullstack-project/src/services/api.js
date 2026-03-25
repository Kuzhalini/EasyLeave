// API Service - For connecting to Spring Boot Backend
// Replace mock data service with this when backend is running

const API_BASE_URL = 'http://localhost:8080/api';

// Helper to get auth token
const getToken = () => {
  const user = localStorage.getItem('easyLeaveUser');
  if (user) {
    return JSON.parse(user).token;
  }
  return null;
};

// API Headers
const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
  },
  
  validate: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/validate`, {
      headers: getHeaders()
    });
    return response.json();
  }
};

// Leave API
export const leaveAPI = {
  apply: async (leaveData) => {
    const response = await fetch(`${API_BASE_URL}/leaves/apply`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(leaveData)
    });
    if (!response.ok) throw new Error('Failed to apply for leave');
    return response.json();
  },
  
  getMyLeaves: async (empId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/my-leaves/${empId}`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getBalance: async (empId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/balance/${empId}`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getAllLeaves: async () => {
    const response = await fetch(`${API_BASE_URL}/leaves/all`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getPendingLeaves: async () => {
    const response = await fetch(`${API_BASE_URL}/leaves/pending`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getManagerEmployeeLeaves: async (managerId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/manager/${managerId}`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  approve: async (leaveId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/approve/${leaveId}`, {
      method: 'PUT',
      headers: getHeaders()
    });
    return response.json();
  },
  
  reject: async (leaveId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/reject/${leaveId}`, {
      method: 'PUT',
      headers: getHeaders()
    });
    return response.json();
  },
  
  getAllBalances: async () => {
    const response = await fetch(`${API_BASE_URL}/leaves/balances`, {
      headers: getHeaders()
    });
    return response.json();
  }
};

// User API
export const userAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getByManager: async (managerId) => {
    const response = await fetch(`${API_BASE_URL}/users/manager/${managerId}/employees`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  getByRole: async (role) => {
    const response = await fetch(`${API_BASE_URL}/users/role/${role}`, {
      headers: getHeaders()
    });
    return response.json();
  },
  
  create: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData)
    });
    return response.json();
  },
  
  update: async (id, userData) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(userData)
    });
    return response.json();
  },
  
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return response.ok;
  }
};

export default {
  auth: authAPI,
  leave: leaveAPI,
  user: userAPI
};
