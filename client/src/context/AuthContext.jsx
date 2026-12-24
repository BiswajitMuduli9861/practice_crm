import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCurrentUser = async () => {
      const token = localStorage.getItem("crmToken");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem("crmToken");
      } finally {
        setLoading(false);
      }
    };

    loadCurrentUser();
  }, []);

  const saveLogin = (loginResponse) => {
    localStorage.setItem("crmToken", loginResponse.token);
    setUser(loginResponse.user);
  };

  const logout = () => {
    localStorage.removeItem("crmToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, saveLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
