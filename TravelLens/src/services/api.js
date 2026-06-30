import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api/';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add authorization token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle session expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Optional: Redirect to login or dispatch log out
    }
    return Promise.reject(error);
  }
);

// --- API Wrapper Functions ---

export const authAPI = {
  login: (credentials) => api.post('users/login/', credentials),
  register: (userData) => api.post('users/register/', userData),
  logout: () => api.post('users/logout/', {}),
  getProfile: () => api.get('users/profile/'),
  updateProfile: (profileData) => {
    // If we upload file avatar, we need multipart/form-data
    const isMultipart = profileData instanceof FormData;
    return api.put('users/profile/', profileData, {
      headers: {
        'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
      },
    });
  },
  forgotPassword: (data) => api.post('users/forgot-password/', data),
};

export const heritageAPI = {
  listDestinations: (search = '', season = '') => {
    let params = [];
    if (search) params.push(`search=${encodeURIComponent(search)}`);
    if (season) params.push(`season=${encodeURIComponent(season)}`);
    const query = params.length > 0 ? `?${params.join('&')}` : '';
    return api.get(`heritage/${query}`);
  },
  getDestination: (id) => api.get(`heritage/${id}/`),
  toggleSave: (id) => api.post(`heritage/${id}/save/`, {}),
  listSaved: () => api.get('heritage/saved/'),
};

export const plannerAPI = {
  generatePlan: (planParams) => api.post('planner/generate/', planParams),
  getHistory: () => api.get('planner/history/'),
  deletePlan: (id) => api.delete(`planner/history/${id}/`),
  getPDFUrl: (id) => `${API_BASE_URL}planner/${id}/pdf/`,
  sendChatMessage: (message, history) => api.post('planner/chat/', { message, history }),
};

export const reviewsAPI = {
  getReviews: (destinationId) => api.get(`reviews/destination/${destinationId}/`),
  postReview: (destinationId, reviewData) => api.post(`reviews/destination/${destinationId}/`, reviewData),
  getUserReviews: () => api.get('reviews/user/'),
  deleteReview: (id) => api.delete(`reviews/${id}/`),
};

export const galleryAPI = {
  listPhotos: (filterUser = false) => {
    const query = filterUser ? '?user=me' : '';
    return api.get(`gallery/${query}`);
  },
  uploadPhoto: (formData) => {
    return api.post('gallery/upload/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  deletePhoto: (id) => api.delete(`gallery/${id}/`),
};

export const adminAPI = {
  getStats: () => api.get('adminpanel/stats/'),
  createDestination: (data) => {
    const isMultipart = data instanceof FormData;
    return api.post('adminpanel/destinations/', data, {
      headers: {
        'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
      },
    });
  },
  updateDestination: (id, data) => {
    const isMultipart = data instanceof FormData;
    return api.put(`adminpanel/destinations/${id}/`, data, {
      headers: {
        'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
      },
    });
  },
  deleteDestination: (id) => api.delete(`adminpanel/destinations/${id}/`),
  listUsers: () => api.get('adminpanel/users/'),
  deleteUser: (id) => api.delete(`adminpanel/users/${id}/`),
  listReviews: () => api.get('adminpanel/reviews/'),
  listGallery: () => api.get('adminpanel/gallery/'),
};

export default api;
export { API_BASE_URL };
