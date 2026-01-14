// API Client สำหรับเชื่อมต่อกับ Backend

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor สำหรับเพิ่ม access token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor สำหรับ refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });
          const { access_token } = response.data;
          localStorage.setItem('access_token', access_token);
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data: { name: string; email: string; password: string; role?: string }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  registerDealer: async (data: {
    name: string;
    email: string;
    password: string;
    shopName: string;
    phone: string;
    address: string;
    province: string;
    lineID?: string;
  }) => {
    const response = await api.post('/auth/register/dealer', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post<{ access_token: string; refresh_token: string }>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      await api.post('/auth/logout', { refresh_token: refreshToken });
    }
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  refresh: async (refreshToken: string) => {
    const response = await api.post<{ access_token: string }>('/auth/refresh', {
      refresh_token: refreshToken,
    });
    return response.data;
  },
};

// Car API
export const carAPI = {
  getCars: async (params?: any) => {
    const response = await api.get('/cars', { params });
    return response.data;
  },

  getCarDetail: async (id: number) => {
    const response = await api.get(`/cars/${id}`);
    return response.data;
  },

  createCar: async (data: any) => {
    const response = await api.post('/cars', data);
    return response.data;
  },

  updateCar: async (id: number, data: any) => {
    const response = await api.put(`/cars/${id}`, data);
    return response.data;
  },

  deleteCar: async (id: number) => {
    const response = await api.delete(`/cars/${id}`);
    return response.data;
  },

  recordContact: async (id: number, contactVia: string) => {
    const response = await api.post(`/cars/${id}/contact`, { contactVia });
    return response.data;
  },

  promoteCar: async (id: number) => {
    const response = await api.post(`/cars/${id}/promote`);
    return response.data;
  },

  getCarStats: async (id: number) => {
    const response = await api.get(`/cars/${id}/stats`);
    return response.data;
  },
};

// Dealer API
export const dealerAPI = {
  getDealers: async () => {
    const response = await api.get('/dealers');
    return response.data;
  },

  getDealer: async (id: number) => {
    const response = await api.get(`/dealers/${id}`);
    return response.data;
  },

  createDealer: async (data: any) => {
    const response = await api.post('/dealers', data);
    return response.data;
  },

  updateDealer: async (id: number, data: any) => {
    const response = await api.put(`/dealers/${id}`, data);
    return response.data;
  },
};

// Review API
export const reviewAPI = {
  getReviewsByDealer: async (dealerId: number) => {
    const response = await api.get(`/dealers/${dealerId}/reviews`);
    return response.data;
  },

  createReview: async (data: any) => {
    const response = await api.post('/reviews', data);
    return response.data;
  },
};

// Favorite API
export const favoriteAPI = {
  getFavoritesByUser: async (userId: number) => {
    const response = await api.get(`/users/${userId}/favorites`);
    return response.data;
  },

  addFavorite: async (carId: number) => {
    const response = await api.post('/favorites', { CarID: carId });
    return response.data;
  },

  removeFavorite: async (favoriteId: number) => {
    const response = await api.delete(`/favorites/${favoriteId}`);
    return response.data;
  },
};

// Lead API
export const leadAPI = {
  createLead: async (data: { CarID: number; ContactVia: string }) => {
    const response = await api.post('/leads', data);
    return response.data;
  },

  getLeadsByDealer: async (dealerId: number) => {
    const response = await api.get(`/dealers/${dealerId}/leads`);
    return response.data;
  },
};

// User API
export const userAPI = {
  getUser: async (id: number) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  updateUser: async (id: number, data: any) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },
};

// Admin API
export const adminAPI = {
  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  getDealers: async () => {
    const response = await api.get('/admin/dealers');
    return response.data;
  },

  getReports: async () => {
    const response = await api.get('/admin/reports');
    return response.data;
  },

  approveDealer: async (dealerId: number) => {
    const response = await api.post(`/admin/dealers/${dealerId}/approve`);
    return response.data;
  },

  hideCar: async (carId: number) => {
    const response = await api.post(`/admin/cars/${carId}/hide`);
    return response.data;
  },

  flagCar: async (carId: number, reason: string) => {
    const response = await api.post(`/admin/cars/${carId}/flag`, { reason });
    return response.data;
  },

  deleteCar: async (carId: number) => {
    const response = await api.delete(`/admin/cars/${carId}`);
    return response.data;
  },
};

// Car Image API
export const carImageAPI = {
  getImages: async (carId: number) => {
    const response = await api.get(`/cars/${carId}/images`);
    return response.data;
  },

  addImage: async (carId: number, imageUrl: string, sortOrder: number) => {
    const response = await api.post(`/cars/${carId}/images`, {
      ImageURL: imageUrl,
      SortOrder: sortOrder,
    });
    return response.data;
  },

  deleteImage: async (imageId: number) => {
    const response = await api.delete(`/images/${imageId}`);
    return response.data;
  },
};

export default api;
