import { useAuth } from "./useAuth";

export const usePermission = () => {
  const { permissions } = useAuth();

  const hasFeaturePermission = (featureName: string) => {
    if (!permissions) return false;

    // Check if permissions is an array of objects
    if (Array.isArray(permissions) && permissions.length > 0 && typeof permissions[0] === 'object') {
      return permissions.some((p) => p.featureName?.toLowerCase() === featureName.toLowerCase());
    }
    // Check if permissions is an object with feature names as keys
    else if (typeof permissions === 'object' && !Array.isArray(permissions)) {
      return Object.keys(permissions).some(key => key.toLowerCase() === featureName.toLowerCase());
    }
    // Check if permissions is an array of strings (feature names)
    else if (Array.isArray(permissions) && typeof permissions[0] === 'string') {
      return permissions.some(p => p.toLowerCase() === featureName.toLowerCase());
    }
    // For other arrays, assume user has access if they have any permissions
    return permissions.length > 0;
  };

  const hasActionPermission = (featureName: string, action: string) => {
    if (!permissions) return false;

    // Check if permissions is an array of objects (expected format)
    if (Array.isArray(permissions) && permissions.length > 0 && typeof permissions[0] === 'object') {
      const featurePermission = permissions.find((p) => p.featureName?.toLowerCase() === featureName.toLowerCase());
      if (!featurePermission) return false;

      const perms = featurePermission.permissions || featurePermission.actions;
      if (Array.isArray(perms)) {
        return perms.some(p => p.toLowerCase() === action.toLowerCase());
      } else if (typeof perms === 'string') {
        return perms.toLowerCase() === action.toLowerCase();
      }
      // Check if the permission object has action as boolean properties
      else if (typeof featurePermission[action] === 'boolean') {
        return featurePermission[action];
      }
      // If perms is not array or string, assume user has the permission if they have access to the feature
      return true;
    }
    // Check if permissions is an object with feature names as keys
    else if (typeof permissions === 'object' && !Array.isArray(permissions)) {
      const featurePerms = permissions[featureName];
      if (Array.isArray(featurePerms)) {
        return featurePerms.some(p => p.toLowerCase() === action.toLowerCase());
      } else if (typeof featurePerms === 'string') {
        return featurePerms.toLowerCase() === action.toLowerCase();
      }
      // If featurePerms exists but is not array or string, assume user has the permission
      if (featurePerms !== undefined) {
        return true;
      }
    }
    // Check if permissions is a simple array
    else if (Array.isArray(permissions)) {
      // Check if it's an array of strings (feature names)
      if (typeof permissions[0] === 'string') {
        const hasFeature = permissions.some(p => p.toLowerCase() === featureName.toLowerCase());
        return hasFeature; // If user has access to feature, assume they have all actions
      } else {
        // Array of actions for all features
        return permissions.some(p => p.toLowerCase() === action.toLowerCase());
      }
    }

    // Fallback: if user has access to the feature, assume they have the permission
    return hasFeaturePermission(featureName);
  };

  const canCreate = (featureName: string) => hasActionPermission(featureName, "create");
  const canRead = (featureName: string) => hasActionPermission(featureName, "read");
  const canUpdate = (featureName: string) => hasActionPermission(featureName, "update");
  const canDelete = (featureName: string) => hasActionPermission(featureName, "delete");

  return {
    hasFeaturePermission,
    hasActionPermission,
    canCreate,
    canRead,
    canUpdate,
    canDelete,
  };
};