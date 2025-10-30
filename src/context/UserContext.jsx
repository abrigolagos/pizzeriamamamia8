/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useCallback } from "react";

const API_BASE = "http://localhost:5000";
const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const persistSession = (jwt, email) => {
    if (jwt && email) {
      localStorage.setItem("token", jwt);
      localStorage.setItem("user", JSON.stringify({ email }));
      setToken(jwt);
      setUser({ email });
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    }
  };

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error de autenticación");
      persistSession(data.token, data.email);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al registrar");
      persistSession(data.token, data.email);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const getProfile = useCallback(async () => {
    if (!token) return null;
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) {
      persistSession(null, null);
      return null;
    }
    setUser({ email: data.email });
    localStorage.setItem("user", JSON.stringify({ email: data.email }));
    return data;
  }, [token]);

  const logout = useCallback(() => {
    persistSession(null, null);
  }, []);

  useEffect(() => {
    if (token && !user) getProfile();
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <UserContext.Provider
      value={{ token, user, loading, login, register, getProfile, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};
