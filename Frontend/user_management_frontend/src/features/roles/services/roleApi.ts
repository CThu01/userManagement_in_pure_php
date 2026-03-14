import { api } from "../../../lib/apiClient";
import type { apiResponse } from "../../../types/apiResponse";
import type { Role } from "../types/role.types";

const normalizeRole = <TRole extends { permissions?: Role["permissions"] | null }>(
  role: TRole,
): TRole & { permissions: Role["permissions"] } => ({
  ...role,
  permissions: Array.isArray(role.permissions) ? role.permissions : [],
});

export const getRoles = async (): Promise<Role[]> => {
  const res = await api.get<apiResponse<Role[]>>("/roles");
  return Array.isArray(res.data.data)
    ? res.data.data.map((role) => normalizeRole(role))
    : [];
};

export interface RoleRequest {
  name: string;
  permissions: Array<{
    featureId: number;
    actions: string[];
  }>;
}

export interface RoleResponse {
  id: number;
  name: string;
  permissions: Array<{
    featureId: number;
    featureName: string;
    permissions: string[];
  }>;
}

export const createRole = async (
  payload: RoleRequest
): Promise<RoleResponse> => {
  const res = await api.post<apiResponse<RoleResponse>>("/role", payload);
  return normalizeRole(res.data.data);
};

export const getRoleById = async (id: number): Promise<RoleResponse> => {
  const res = await api.get<apiResponse<RoleResponse>>(`/role/${id}`);
  return normalizeRole(res.data.data);
};

export const updateRole = async (
  id: number,
  payload: RoleRequest
): Promise<RoleResponse> => {
  const res = await api.put<apiResponse<RoleResponse>>(`/role/${id}`, payload);
  return normalizeRole(res.data.data);
};

export const deleteRole = async (id: number): Promise<void> => {
  await api.delete(`/role/${id}`);
};