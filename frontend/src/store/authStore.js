import { create } from 'zustand';
import api from '../lib/api';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, tokens } = response.data;
      
      localStorage.setItem('token', tokens.accessToken);
      
      set({ 
        user, 
        token: tokens.accessToken, 
        isAuthenticated: true, 
        loading: false 
      });
      
      return user;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  getMe: async () => {
    try {
      const response = await api.get('/auth/me');
      set({ user: response.data.user });
    } catch (error) {
      // Handled by interceptor
    }
  },
}));

export default useAuthStore;
