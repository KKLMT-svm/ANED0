import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from "../services/api.js";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      const storedUser = authService.getUser();

      if (storedUser) {
        setUser(storedUser);
        await verifyToken();
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  const verifyToken = async () => {
    try {
      const response = await authService.getCurrentUser();
      setUser(response.user);
    } catch (error) {
      logout();
    }
  };

  const register = async (userData) => {
    setError(null);

    try {
      const response = await authService.register(userData);
      setUser(response.user);

      return { success: true, data: response };

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setError(errorMessage);

      return { success: false, error: errorMessage };
    }
  };

  const login = async (userData) => {
    setError(null);

    try {
      const response = await authService.login(userData);

      return { success: true, data: response };

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setError(errorMessage);

      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};