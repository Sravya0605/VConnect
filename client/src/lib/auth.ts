import { apiRequest } from "./queryClient";
import { User, UserRole } from "@shared/schema";
import { create } from "zustand";

interface AuthState {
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
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  error: null,

  login: async (collegeId: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiRequest("POST", "/api/auth/login", { collegeId, password });
      const user = await response.json();
      set({ user, isLoading: false });
    } catch (error) {
      set({ error: "Invalid college ID or password", isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await apiRequest("POST", "/api/auth/logout");
      set({ user: null, isLoading: false });
    } catch (error) {
      set({ error: "Failed to logout", isLoading: false });
    }
  },

  signup: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiRequest("POST", "/api/users", userData);
      if (response.ok) {
        // After signup, log in automatically
        await get().login(userData.collegeId, userData.password);
      }
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : "Registration failed";
      set({ error: errorMessage, isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/auth/user", {
        credentials: "include",
      });
      
      if (response.ok) {
        const user = await response.json();
        set({ user, isLoading: false });
      } else {
        set({ user: null, isLoading: false });
      }
    } catch (error) {
      set({ user: null, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

// Check if user has required role
export const hasRole = (user: User | null, roles: string[]): boolean => {
  if (!user) return false;
  return roles.includes(user.role);
};

// Check if user can post announcements
export const canPostAnnouncements = (user: User | null): boolean => {
  return hasRole(user, [UserRole.FACULTY, UserRole.CLUB_LEADER]);
};
