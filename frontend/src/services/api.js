const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => {
  return localStorage.getItem('token');
};

const apiCall = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

export const authAPI = {
  register: (data) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  login: (data) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  getMe: () => apiCall('/auth/me')
};

export const userAPI = {
  getProfile: () => apiCall('/user/profile'),
  updateProfile: (data) => apiCall('/user/profile', {
    method: 'PUT',
    body: JSON.stringify(data)
  })
};

export const progressAPI = {
  getProgress: () => apiCall('/progress'),
  createProgress: (data) => apiCall('/progress', {
    method: 'POST',
    body: JSON.stringify(data)
  })
};

export const plansAPI = {
  getWorkoutPlan: () => apiCall('/plans/workout'),
  getDietPlan: () => apiCall('/plans/diet')
};

export const chatbotAPI = {
  sendMessage: (message, step) => apiCall('/chatbot/message', {
    method: 'POST',
    body: JSON.stringify({ message, step })
  }),
  getStatus: () => apiCall('/chatbot/status')
};

