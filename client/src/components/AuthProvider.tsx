import React, { createContext, useContext, useEffect, ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { User } from "@shared/schema";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (collegeId: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (userData: {
    collegeId: string;
    password: string;
    name: string;
    email: string;
    role: string;
    department?: string;
    contact?: string;
    office?: string;
  }) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const {
    user,
    isLoading,
    error,
    login,
    logout,
    signup,
    checkAuth,
    clearError,
  } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        login,
        logout,
        signup,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
