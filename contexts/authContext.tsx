import React, { createContext, useContext, useEffect, useState } from "react";
import { Models } from "react-native-appwrite";
import authService from "../services/authService";

type AuthContextType = {
  user: Models.User | null;
  loading: boolean;
  register: (email: string, password: string) => Promise<any>;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<any>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  register: async (email: string, password: string) => ({}),
  login: async (email: string, password: string) => ({}),
  logout: async () => ({}),
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<Models.User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const checkUser = async () => {
    setLoading(true);

    const response = await authService.getUser();

    if (response && !response?.error) {
      setUser(response);
    } else {
      setUser(null);
    }

    setLoading(false);
  };

  useEffect(() => {
    checkUser();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password);

    if (!response?.error) {
      await checkUser();

      return { success: true };
    } else {
      return response;
    }
  };

  const register = async (email: string, password: string) => {
    const response = await authService.register(email, password);

    if (!response?.error) {
      // Auto login after successful registration
      return login(email, password);
    } else {
      return response;
    }
  };

  const logout = async () => {
    const response = await authService.logout();

    if (!response?.error) {
      setUser(null);

      return { success: true };
    } else {
      return response;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
