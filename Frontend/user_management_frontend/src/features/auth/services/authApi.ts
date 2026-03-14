import { api } from "../../../lib/apiClient";
import type { apiResponse } from "../../../types/apiResponse";
import type { User } from "../../users/types/user.types";

export interface LoginRequest {
  email: string;
  password: string;
}

export const login = async (data: LoginRequest): Promise<User> => {
  const res = await api.post<apiResponse<User>>("/login", data);
  return res.data.data;
};