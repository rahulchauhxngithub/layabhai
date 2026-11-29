import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api.js';

// A shared notice board: every page can ask "who is logged in?"
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the site opens, ask the server if we are already logged in
  useEffect(() => {
    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function register(form) {
    const data = await api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    setUser(data.user);
    return data.user;
  }

  async function login(form) {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    await api('/auth/logout', { method: 'POST' });
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}