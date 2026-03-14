import type { User } from "../../users/types/user.types";
import type { RoleResponse } from "../../roles/services/roleApi";

export interface AuthState {
  user: User | null;
  permissions: RoleResponse["permissions"] | null;
  isAuthenticated: boolean;
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}