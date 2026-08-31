import React, { createContext, useState, useEffect, useCallback } from "react";
import type { User, Role } from "../types";
import { DEMO_USERS } from "../data/demo";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => ({ success: false }),
  logout: () => {},
  isLoading: true,
});

const DEMO_PASSWORDS: Record<string, string> = {
  "citizen@demo.in": "demo123",
  "officer@demo.in": "demo123",
  "admin@demo.in": "demo123",
  "super@demo.in": "demo123",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("lrs_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("lrs_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 800));
    const expectedPassword = DEMO_PASSWORDS[email];
    if (!expectedPassword || expectedPassword !== password) {
      return { success: false, error: "Invalid email or password" };
    }
    const found = DEMO_USERS.find((u) => u.email === email);
    if (!found) return { success: false, error: "User not found" };
    const updated = { ...found, lastLogin: new Date().toISOString() };
    setUser(updated);
    localStorage.setItem("lrs_user", JSON.stringify(updated));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("lrs_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function getDashboardRoute(role: Role): string {
  switch (role) {
    case "citizen": return "/dashboard";
    case "officer": return "/officer/cases";
    case "admin": return "/admin";
    case "superadmin": return "/admin";
    default: return "/dashboard";
  }
}
