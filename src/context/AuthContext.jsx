import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const dummyUser = {
  id: 1,
  full_name: 'Admin User',
  username: 'admin',
  email: 'admin@pharmacy.com',
  phone_number: '+1 234 567 890',
  role_name: 'Super Admin',
  status: 'active',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setUser(dummyUser);
    }
    setLoading(false);
  }, [token]);

  const login = (credentials) => {
    // Placeholder – will call authService.login(credentials)
    const fakeToken = 'dummy-jwt-token';
    localStorage.setItem('token', fakeToken);
    setToken(fakeToken);
    setUser(dummyUser);
    return Promise.resolve({ success: true });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
