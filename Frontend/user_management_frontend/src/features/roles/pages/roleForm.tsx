import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check, LockKeyhole, Sparkles } from "lucide-react";
import type { RoleRequest } from "../services/roleApi";
import { getFeatures } from "../../features/services/featureApi";
import type { Feature } from "../../features/types/feature.types";

const ACTIONS = ["read", "create", "update", "delete"];

interface Props {
  initial?: Partial<RoleRequest>;
  onSubmit: (data: RoleRequest) => void;
  submitLabel?: string;
}

export default function RoleForm({
  initial = {},
  onSubmit,
  submitLabel = "Save",
}: Props) {
  const [name, setName] = React.useState(initial.name || "");
  const [permissions, setPermissions] = React.useState<
    RoleRequest["permissions"]
  >(initial.permissions || []);
  const [features, setFeatures] = React.useState<Feature[]>([]);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    getFeatures().then(setFeatures);
  }, []);

  const toggleAction = (featureId: number, action: string) => {
    setPermissions((prev) => {
      const idx = prev.findIndex((p) => p.featureId === featureId);
      if (idx === -1) {
        return [...prev, { featureId, actions: [action] }];
      }
      const permissionsForFeature = prev[idx];
      const has = permissionsForFeature.actions.includes(action);
      const newActions = has
        ? permissionsForFeature.actions.filter((a) => a !== action)
        : [...permissionsForFeature.actions, action];
      const updated = [...prev];
      if (newActions.length === 0) {
        updated.splice(idx, 1);
      } else {
        updated[idx] = { featureId, actions: newActions };
      }
      return updated;
    });
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (permissions.length === 0)
      errs.permissions = "Select at least one permission";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name, permissions });
  };

  const hasAction = (featureId: number, action: string) => {
    const p = permissions.find((p) => p.featureId === featureId);
    return p ? p.actions.includes(action) : false;
  };

  const selectedFeatureCount = permissions.length;
  const selectedPermissionCount = permissions.reduce(
    (count, item) => count + item.actions.length,
    0,
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-emerald-200/70 bg-emerald-50/70 py-4 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
          <CardContent className="px-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Selected Features
            </p>
            <p className="mt-2 text-3xl font-semibold text-foreground">
              {selectedFeatureCount}
            </p>
          </CardContent>
        </Card>
        <Card className="border-cyan-200/70 bg-cyan-50/70 py-4 shadow-none dark:border-cyan-900 dark:bg-cyan-950/30">
          <CardContent className="px-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Active Permissions
            </p>
            <p className="mt-2 text-3xl font-semibold text-foreground">
              {selectedPermissionCount}
            </p>
          </CardContent>
        </Card>
        <Card className="border-amber-200/70 bg-amber-50/70 py-4 shadow-none dark:border-amber-900 dark:bg-amber-950/30">
          <CardContent className="px-5">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <Sparkles className="size-4" />
              <p className="text-xs font-medium uppercase tracking-[0.18em]">
                Role Status
              </p>
            </div>
            <p className="mt-2 text-sm font-medium text-foreground">
              {name.trim() ? "Ready to configure" : "Add role name first"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <LockKeyhole className="size-5 text-emerald-600" />
            <CardTitle>Role Identity</CardTitle>
          </div>
          <CardDescription>
            Give this role a clear, recognizable name so it is easy to manage
            later.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <label htmlFor="role-name" className="text-sm font-medium">
              Role Name
            </label>
            <input
              id="role-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Accountant, Sales Lead, Support Agent"
              className={cn(
                "block w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring",
                errors.name ? "border-red-500" : "border-border",
              )}
            />
            <p className="text-xs text-muted-foreground">
              Choose a business-friendly name that explains what this role does.
            </p>
            {errors.name && (
              <p className="text-xs text-red-600">{errors.name}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
          <CardDescription>
            Select the exact features and actions this role should be able to
            access.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {ACTIONS.map((action) => (
              <Badge key={action} variant="outline" className="capitalize">
                {action}
              </Badge>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {features.map((f) => {
              const activeActions =
                permissions.find((permission) => permission.featureId === f.id)
                  ?.actions.length ?? 0;

              return (
                <div
                  key={f.id}
                  className={cn(
                    "rounded-2xl border p-4 transition-colors",
                    activeActions > 0
                      ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20"
                      : "border-border bg-background",
                  )}
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {f.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Feature #{f.id}
                      </p>
                    </div>
                    {activeActions > 0 && (
                      <Badge variant="success" className="gap-1">
                        <Check className="size-3" />
                        {activeActions} selected
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {ACTIONS.map((act) => {
                      const active = hasAction(f.id, act);

                      return (
                        <button
                          key={act}
                          type="button"
                          onClick={() => toggleAction(f.id, act)}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium capitalize transition",
                            active
                              ? "border-emerald-500 bg-emerald-600 text-white shadow-sm"
                              : "border-border bg-background text-foreground hover:bg-muted",
                          )}
                        >
                          <span
                            className={cn(
                              "size-2 rounded-full",
                              active ? "bg-white" : "bg-muted-foreground/40",
                            )}
                          />
                          {act}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {errors.permissions && (
            <p className="text-xs text-red-600">{errors.permissions}</p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background/80 px-5 py-4">
        <div>
          <p className="text-sm font-medium text-foreground">
            Ready to save this role?
          </p>
          <p className="text-xs text-muted-foreground">
            Review the selections above, then create the role.
          </p>
        </div>
        <Button type="submit" size="lg" className="min-w-36">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
