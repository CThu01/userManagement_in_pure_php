import * as React from "react";
import { useParams } from "react-router-dom";
import type { Feature } from "../types/feature.types";
import {
  createFeature,
  deleteFeature,
  getFeatureById,
  getFeatures,
  updateFeature,
} from "../services/featureApi";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function FeaturePage() {
  const { id } = useParams<{ id: string }>();
  const [feature, setFeature] = React.useState<Feature | null>(null);
  const [features, setFeatures] = React.useState<Feature[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [formName, setFormName] = React.useState("");
  const [editingFeatureId, setEditingFeatureId] = React.useState<number | null>(
    null,
  );
  const [submitting, setSubmitting] = React.useState(false);
  const { permissions } = useAuth();

  const loadPageData = React.useCallback(async () => {
    if (!id) return;

    setLoading(true);
    try {
      const num = parseInt(id, 10);
      const [currentFeature, allFeatures] = await Promise.all([
        getFeatureById(num),
        getFeatures(),
      ]);

      setFeature(currentFeature ?? null);
      setFeatures(Array.isArray(allFeatures) ? allFeatures : []);
    } catch (error) {
      console.error(error);
      setFeature(null);
      setFeatures([]);
    } finally {
      setLoading(false);
    }
  }, [id]);

  React.useEffect(() => {
    loadPageData();
  }, [loadPageData]);

  const allowedActions = React.useMemo(() => {
    if (!feature || !permissions) return [] as string[];

    const featurePermission = permissions.find(
      (p) =>
        p.featureId === feature.id ||
        p.featureName?.toLowerCase() === feature.name.toLowerCase(),
    );

    if (!featurePermission?.permissions) return [] as string[];
    return featurePermission.permissions.map((action) => action.toLowerCase());
  }, [feature, permissions]);

  const isFeatureManagementPage = React.useMemo(() => {
    const name = feature?.name?.toLowerCase() ?? "";
    return name === "features management" || name === "feature management";
  }, [feature]);

  const canCreateFeature = allowedActions.includes("create");
  const canUpdateFeature = allowedActions.includes("update");
  const canDeleteFeature = allowedActions.includes("delete");

  const resetForm = () => {
    setFormName("");
    setEditingFeatureId(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = formName.trim();
    if (!trimmedName) {
      alert("Feature name is required");
      return;
    }

    setSubmitting(true);
    try {
      if (editingFeatureId !== null) {
        await updateFeature(editingFeatureId, { name: trimmedName });
      } else {
        await createFeature({ name: trimmedName });
      }

      resetForm();
      await loadPageData();
    } catch (error) {
      console.error(error);
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      alert(
        err.response?.data?.message ?? err.message ?? "Failed to save feature",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item: Feature) => {
    setEditingFeatureId(item.id);
    setFormName(item.name);
  };

  const handleDelete = async (item: Feature) => {
    if (!window.confirm(`Delete feature "${item.name}"?`)) return;

    setSubmitting(true);
    try {
      await deleteFeature(item.id);
      if (editingFeatureId === item.id) {
        resetForm();
      }
      await loadPageData();
    } catch (error) {
      console.error(error);
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      alert(
        err.response?.data?.message ??
          err.message ??
          "Failed to delete feature",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {loading ? (
        <p>Loading feature...</p>
      ) : feature ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-3xl">{feature.name}</CardTitle>
              <Badge variant="outline">Feature ID: {feature.id}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Your permissions for this feature:
            </p>
            <div className="flex flex-wrap gap-2">
              {allowedActions.map((action) => (
                <Badge key={action} variant="secondary" className="capitalize">
                  {action}
                </Badge>
              ))}
            </div>
            {allowedActions.length === 0 && (
              <p className="text-sm text-red-600">
                You do not have any permissions for this feature.
              </p>
            )}

            {isFeatureManagementPage && (
              <div className="space-y-6 border-t pt-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">Manage Features</h2>
                  <p className="text-sm text-muted-foreground">
                    Create, update, and delete feature records from this page.
                  </p>
                </div>

                {(canCreateFeature || editingFeatureId !== null) && (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-xl border p-4"
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="feature-name"
                        className="text-sm font-medium"
                      >
                        Feature Name
                      </label>
                      <input
                        id="feature-name"
                        value={formName}
                        onChange={(event) => setFormName(event.target.value)}
                        placeholder="Enter feature name"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="submit"
                        disabled={
                          submitting ||
                          (!canCreateFeature && editingFeatureId === null)
                        }
                      >
                        {submitting
                          ? "Saving..."
                          : editingFeatureId !== null
                            ? "Update Feature"
                            : "Create Feature"}
                      </Button>
                      {editingFeatureId !== null && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={resetForm}
                          disabled={submitting}
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </form>
                )}

                <div className="overflow-hidden rounded-xl border">
                  <table className="min-w-full divide-y divide-border text-sm">
                    <thead className="bg-muted/40">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">ID</th>
                        <th className="px-4 py-3 text-left font-medium">
                          Feature Name
                        </th>
                        {(canUpdateFeature || canDeleteFeature) && (
                          <th className="px-4 py-3 text-right font-medium">
                            Actions
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-background">
                      {features.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3">{item.id}</td>
                          <td className="px-4 py-3 font-medium">{item.name}</td>
                          {(canUpdateFeature || canDeleteFeature) && (
                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-2">
                                {canUpdateFeature && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleEdit(item)}
                                    disabled={submitting}
                                  >
                                    Edit
                                  </Button>
                                )}
                                {canDeleteFeature && (
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => handleDelete(item)}
                                    disabled={submitting}
                                  >
                                    Delete
                                  </Button>
                                )}
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                      {features.length === 0 && (
                        <tr>
                          <td
                            className="px-4 py-6 text-center text-muted-foreground"
                            colSpan={
                              canUpdateFeature || canDeleteFeature ? 3 : 2
                            }
                          >
                            No features found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <p>Feature not found.</p>
      )}
    </div>
  );
}
