import * as React from "react";
import { login as apiLogin } from "../services/authApi";
import { getRoleById } from "../../roles/services/roleApi";
import type { AuthState } from "../types/auth.types";
import { AuthContext } from "../../../hooks/useAuth";

const AUTH_STORAGE_KEY = "user_management_auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>(() => {
    // Initialize state from localStorage
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Validate that we have the required data
        if (parsed.user && parsed.permissions !== undefined) {
          return {
            user: parsed.user,
            permissions: parsed.permissions,
            isAuthenticated: true,
          };
        } else {
          // Invalid data, remove it
          localStorage.removeItem(AUTH_STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error("Error loading auth state from localStorage:", error);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    return {
      user: null,
      permissions: null,
      isAuthenticated: false,
    };
  });

  const login = async (email: string, password: string) => {
    const user = await apiLogin({ email, password });
    const role = await getRoleById(user.roleId);
    const newState = {
      user,
      permissions: role.permissions,
      isAuthenticated: true,
    };
    setState(newState);
    // Persist to localStorage
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        user,
        permissions: role.permissions,
      }),
    );
  };

  const logout = () => {
    setState({
      user: null,
      permissions: null,
      isAuthenticated: false,
    });
    // Clear from localStorage
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
