import { api } from "../../../lib/apiClient";
import type { apiResponse } from "../../../types/apiResponse";
import type { Feature } from "../types/feature.types";

export interface FeatureRequest {
  name: string;
}

export const getFeatures = async (): Promise<Feature[]> => {
  const res = await api.get<apiResponse<Feature[]>>("/features");
  return res.data.data;
};

export const getFeatureById = async (id: number): Promise<Feature | undefined> => {
  const list = await getFeatures();
  return list.find((f) => f.id === id);
};

export const createFeature = async (
  payload: FeatureRequest,
): Promise<Feature> => {
  const res = await api.post<apiResponse<Feature>>("/feature", payload);
  return res.data.data;
};

export const updateFeature = async (
  id: number,
  payload: FeatureRequest,
): Promise<Feature> => {
  const res = await api.put<apiResponse<Feature>>(`/feature/${id}`, payload);
  return res.data.data;
};

export const deleteFeature = async (id: number): Promise<Feature> => {
  const res = await api.delete<apiResponse<Feature>>(`/feature/${id}`);
  return res.data.data;
};
