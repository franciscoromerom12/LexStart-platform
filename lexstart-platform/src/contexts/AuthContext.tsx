"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { User, UserRole } from "@/types";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    role: UserRole,
    name: string
  ) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: User[] = [
  {
    id: "1",
    email: "estudiante@demo.com",
    role: "student",
    name: "María García",
    createdAt: new Date(),
  },
  {
    id: "2",
    email: "estudio@demo.com",
    role: "firm",
    name: "Bufete Legal Asociados",
    createdAt: new Date(),
  },
  {
    id: "3",
    email: "admin@demo.com",
    role: "admin",
    name: "Administrador",
    createdAt: new Date(),
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = typeof window !== "undefined" ? localStorage.getItem("lextstart_user") : null;
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("lextstart_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const foundUser = mockUsers.find((u) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("lextstart_user", JSON.stringify(foundUser));
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        role: "student",
        name: email.split("@")[0],
        createdAt: new Date(),
      };
      setUser(newUser);
      localStorage.setItem("lextstart_user", JSON.stringify(newUser));
    }
    setIsLoading(false);
  };

  const register = async (
    email: string,
    password: string,
    role: UserRole,
    name: string
  ) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const newUser: User = {
      id: Date.now().toString(),
      email,
      role,
      name,
      createdAt: new Date(),
    };
    setUser(newUser);
    localStorage.setItem("lextstart_user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("lextstart_user");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
