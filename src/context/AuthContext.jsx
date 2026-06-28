import { useState, useEffect, createContext } from 'react';

const AuthContext = createContext(null);

export { AuthContext };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('taskboard_token'));

  useEffect(() => {
    let cancelled = false;

    async function validateToken() {
      const stored = localStorage.getItem('taskboard_token');
      if (!stored) {
        setToken(null);
        return;
      }

      try {
        const res = await fetch('http://localhost:3001/api/auth/me', {
          headers: { Authorization: `Bearer ${stored}` }
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!cancelled) {
          setToken(stored);
          setUser(data.user);
        }
      } catch {
        localStorage.removeItem('taskboard_token');
        if (!cancelled) {
          setToken(null);
          setUser(null);
        }
      }
    }

    validateToken();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (email, password) => {
    const res = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    localStorage.setItem('taskboard_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const res = await fetch('http://localhost:3001/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    localStorage.setItem('taskboard_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('taskboard_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}