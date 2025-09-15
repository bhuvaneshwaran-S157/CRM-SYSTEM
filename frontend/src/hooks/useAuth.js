import { useState, useEffect, createContext, useContext } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const credentials = localStorage.getItem('credentials');
    const userData = localStorage.getItem('user');
    
    if (credentials && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    console.log('Login attempt with:', credentials.email);
    try {
      // Encode credentials for Basic Auth
      const encodedCredentials = btoa(`${credentials.email}:${credentials.password}`);
      console.log('Encoded credentials:', encodedCredentials);
      localStorage.setItem('credentials', encodedCredentials);
      
      // Get user details
      console.log('Calling getCurrentUser API...');
      const response = await authAPI.getCurrentUser();
      console.log('API response:', response);
      const userData = response.data;
      
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      
      toast.success('Login successful!');
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response);
      localStorage.removeItem('credentials');
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('credentials');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  const hasAnyRole = (roles) => {
    return roles.includes(user?.role);
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    hasRole,
    hasAnyRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};