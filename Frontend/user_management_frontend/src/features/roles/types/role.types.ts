export interface FeaturePermission {
  featureId: number;
  featureName: string;
  permissions: string[];
}

export interface Role {
  id: number;
  name: string;
  permissions: FeaturePermission[];
}