import * as React from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KeyRound, Plus, ShieldCheck, Sparkles } from "lucide-react";
import type { Role } from "../types/role.types";
import { getRoles, deleteRole } from "../services/roleApi";
import { usePermission } from "../../../hooks/usePermission";

export default function RolePage() {
  const [roles, setRoles] = React.useState<Role[]>([]);
  const [loading, setLoading] = React.useState(true);
  const { canCreate, canRead, canUpdate, canDelete } = usePermission();

  const load = React.useCallback(() => {
    setLoading(true);
    getRoles()
      .then(setRoles)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;
    try {
      await deleteRole(id);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete role");
    }
  };

  React.useEffect(() => {
    load();
  }, [load]);

  const rolesWithPermissions = roles.filter(
    (role) => role.permissions.length > 0,
  ).length;

  return (
    <div className="min-h-full bg-linear-to-br from-emerald-50 via-white to-cyan-50 p-6 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="overflow-hidden border-none shadow-xl">
          <div className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 px-8 py-10 text-white">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <Badge className="border-white/20 bg-white/15 text-white">
                  Role Management
                </Badge>
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                    <ShieldCheck className="size-6" />
                  </div>
                  <h1 className="text-4xl font-semibold tracking-tight">
                    Shape access with confidence
                  </h1>
                </div>
                <p className="max-w-3xl text-sm text-white/85 sm:text-base">
                  Build clean role structures, review permission coverage, and
                  keep access governance understandable at a glance.
                </p>
              </div>
              {canCreate("Role Management") && (
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-emerald-700 hover:bg-white/90"
                >
                  <Link to="/roles/create">
                    <Plus />
                    New Role
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-emerald-200/70 bg-emerald-50/70 py-4 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
            <CardContent className="px-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                Total Roles
              </p>
              <p className="mt-2 text-3xl font-semibold">{roles.length}</p>
            </CardContent>
          </Card>
          <Card className="border-cyan-200/70 bg-cyan-50/70 py-4 shadow-none dark:border-cyan-900 dark:bg-cyan-950/30">
            <CardContent className="px-5">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
                <KeyRound className="size-4" />
                <p className="text-xs font-medium uppercase tracking-[0.18em]">
                  Roles With Access
                </p>
              </div>
              <p className="mt-2 text-3xl font-semibold">
                {rolesWithPermissions}
              </p>
            </CardContent>
          </Card>
          <Card className="border-amber-200/70 bg-amber-50/70 py-4 shadow-none dark:border-amber-900 dark:bg-amber-950/30">
            <CardContent className="px-5">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                <Sparkles className="size-4" />
                <p className="text-xs font-medium uppercase tracking-[0.18em]">
                  Empty Roles
                </p>
              </div>
              <p className="mt-2 text-3xl font-semibold">
                {roles.length - rolesWithPermissions}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Roles Directory</CardTitle>
              <CardDescription>
                Review the roles available in the system and maintain access
                models cleanly.
              </CardDescription>
            </div>
            <Badge variant="outline">
              {loading ? "Refreshing" : `${roles.length} records`}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-2xl border">
              <table className="min-w-full divide-y divide-border">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      Coverage
                    </th>
                    {(canRead("Role Management") ||
                      canUpdate("Role Management") ||
                      canDelete("Role Management")) && (
                      <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background">
                  {loading && (
                    <tr>
                      <td
                        colSpan={
                          2 +
                          (canRead("Role Management") ||
                          canUpdate("Role Management") ||
                          canDelete("Role Management")
                            ? 1
                            : 0)
                        }
                        className="px-6 py-10 text-center text-sm text-muted-foreground"
                      >
                        Loading roles...
                      </td>
                    </tr>
                  )}
                  {!loading && roles.length === 0 && (
                    <tr>
                      <td
                        colSpan={
                          2 +
                          (canRead("Role Management") ||
                          canUpdate("Role Management") ||
                          canDelete("Role Management")
                            ? 1
                            : 0)
                        }
                        className="px-6 py-10 text-center text-sm text-muted-foreground"
                      >
                        No roles found.
                      </td>
                    </tr>
                  )}
                  {!loading &&
                    roles.length > 0 &&
                    roles.map((role) => (
                      <tr key={role.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <div className="space-y-1">
                            <p className="font-medium text-foreground">
                              {role.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Role ID #{role.id}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 align-top">
                          <div className="flex flex-wrap gap-2">
                            <Badge
                              variant={
                                role.permissions.length > 0
                                  ? "success"
                                  : "outline"
                              }
                            >
                              {role.permissions.length} features
                            </Badge>
                          </div>
                        </td>
                        {(canRead("Role Management") ||
                          canUpdate("Role Management") ||
                          canDelete("Role Management")) && (
                          <td className="px-6 py-4 align-top">
                            <div className="flex justify-end gap-2">
                              {canRead("Role Management") && (
                                <Button asChild variant="outline" size="sm">
                                  <Link to={`/roles/${role.id}`}>View</Link>
                                </Button>
                              )}
                              {canUpdate("Role Management") && (
                                <Button asChild size="sm">
                                  <Link to={`/roles/${role.id}/edit`}>
                                    Edit
                                  </Link>
                                </Button>
                              )}
                              {canDelete("Role Management") && (
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handleDelete(role.id)}
                                >
                                  Delete
                                </Button>
                              )}
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
