import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('zarbaft_token');
      const adminToken = localStorage.getItem('zarbaft_admin_token');

      try {
        if (token) {
          const res = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data.user);
        }
      } catch {
        localStorage.removeItem('zarbaft_token');
      }

      try {
        if (adminToken) {
          const res = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          if (res.data.user?.role === 'admin') {
            setAdminUser(res.data.user);
          } else {
            localStorage.removeItem('zarbaft_admin_token');
          }
        }
      } catch {
        localStorage.removeItem('zarbaft_admin_token');
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('zarbaft_token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload);
    localStorage.setItem('zarbaft_token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  };

  const adminLogin = async (email, password) => {
    const res = await api.post('/auth/admin/login', { email, password });
    localStorage.setItem('zarbaft_admin_token', res.data.token);
    setAdminUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem('zarbaft_token');
    setUser(null);
  };

  const adminLogout = () => {
    localStorage.removeItem('zarbaft_admin_token');
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        adminUser,
        loading,
        login,
        register,
        adminLogin,
        logout,
        adminLogout,
        setUser,
        setAdminUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
