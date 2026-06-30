import React, { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        
        try {
          // Verify token and sync profile data
          const response = await authAPI.getProfile();
          setUser(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
          console.error("Token verification failed, logging out...", error);
          logoutLocal();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const response = await authAPI.login({ username, password });
      const { token: userToken, user: userData } = response.data;
      
      setToken(userToken);
      setUser(userData);
      localStorage.setItem('token', userToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      const errorMsg = error.response?.data?.error || "Invalid username or password.";
      return { success: false, error: errorMsg };
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const response = await authAPI.register(userData);
      const { token: userToken, user: registeredUser } = response.data;

      setToken(userToken);
      setUser(registeredUser);
      localStorage.setItem('token', userToken);
      localStorage.setItem('user', JSON.stringify(registeredUser));
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      // Format error messages nicely
      let errors = {};
      if (error.response?.data) {
        errors = error.response.data;
      } else {
        errors = { non_field_errors: ["Registration failed. Please try again."] };
      }
      return { success: false, errors };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error("Logout request failed", error);
    } finally {
      logoutLocal();
    }
  };

  const logoutLocal = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateProfile = async (formData) => {
    try {
      const response = await authAPI.updateProfile(formData);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      return { success: true, user: response.data };
    } catch (error) {
      const errors = error.response?.data || { detail: "Failed to update profile." };
      return { success: false, errors };
    }
  };

  const forgotPassword = async (data) => {
    try {
      const response = await authAPI.forgotPassword(data);
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMsg = error.response?.data?.error || "Failed to reset password. Please verify credentials.";
      return { success: false, error: errorMsg };
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
