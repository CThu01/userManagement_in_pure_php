import { api } from "../../../lib/apiClient";
import type { apiResponse } from "../../../types/apiResponse";
import type { User } from "../types/user.types";

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<apiResponse<User[]>>("/user");
  return res.data.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const res = await api.get<apiResponse<User>>(`/user/${id}`);
  return res.data.data;
};

export interface CreateUserRequest {
  name: string;
  username: string;
  email: string;
  password: string;
  roleId: number;
  phone: string;
  address: string;
  gender: "male" | "female";
  isActive: boolean;
}

export const createUser = async (
  payload: CreateUserRequest
): Promise<User> => {
  const res = await api.post<apiResponse<User>>("/user", payload);
  return res.data.data;
};

export const updateUser = async (
  id: number,
  payload: Partial<CreateUserRequest>
): Promise<User> => {
  const res = await api.put<apiResponse<User>>(`/user/${id}`, payload);
  return res.data.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(`/user/${id}`);
};
