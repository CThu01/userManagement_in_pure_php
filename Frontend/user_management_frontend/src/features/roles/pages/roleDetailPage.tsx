import * as React from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import type { RoleResponse } from "../services/roleApi";
import { getRoleById, deleteRole } from "../services/roleApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, KeyRound, ShieldCheck, Trash2 } from "lucide-react";
import { usePermission } from "../../../hooks/usePermission";

export default function RoleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [role, setRole] = React.useState<RoleResponse | null>(null);
  const { canRead, canUpdate, canDelete } = usePermission();

  React.useEffect(() => {
    if (!id) return;
    getRoleById(Number(id)).then(setRole);
  }, [id]);

  const permissions = role?.permissions ?? [];
  const totalActions = permissions.reduce(
    (sum, permission) => sum + (permission.permissions?.length ?? 0),
    0,
  );

  if (!canRead("Role Management")) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Access Denied
          </h1>
          <p>You don't have permission to view roles.</p>
        </div>
      </div>
    );
  }

  if (!role) return <p>Loading role...</p>;

  return (
    <div className="space-y-6 p-2 sm:p-4">
      <Card className="overflow-hidden border-none shadow-xl">
        <div className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <Badge className="border-white/25 bg-white/15 text-white">
                Role Detail
              </Badge>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                  <ShieldCheck className="size-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {role.name}
                  </h1>
                  <p className="text-sm text-white/85">Role ID #{role.id}</p>
                </div>
              </div>
              <p className="max-w-2xl text-sm text-white/85 sm:text-base">
                Inspect assigned feature permissions and manage this role
                safely.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {canUpdate("Role Management") && (
                <Button
                  asChild
                  className="bg-white text-emerald-700 hover:bg-white/90"
                >
                  <Link to={`/roles/${role.id}/edit`}>Edit Role</Link>
                </Button>
              )}
              {canDelete("Role Management") && (
                <Button
                  variant="destructive"
                  className="bg-red-600 text-white hover:bg-red-700"
                  onClick={async () => {
                    if (!window.confirm("Delete this role?")) return;
                    try {
                      await deleteRole(role.id);
                      navigate("/roles");
                    } catch (err) {
                      console.error(err);
                      const e = err as {
                        response?: { data?: { message?: string } };
                        message?: string;
                      };
                      const msg =
                        e.response?.data?.message ??
                        e.message ??
                        "Failed to delete role";
                      alert(msg);
                    }
                  }}
                >
                  <Trash2 />
                  Delete
                </Button>
              )}
              <Button
                asChild
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20"
              >
                <Link to="/roles">
                  <ArrowLeft />
                  Back
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-emerald-200/70 bg-emerald-50/70 py-3 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
          <CardContent className="px-5">
            <p className="text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
              Features Assigned
            </p>
            <p className="mt-1 text-3xl font-semibold">{permissions.length}</p>
          </CardContent>
        </Card>
        <Card className="border-cyan-200/70 bg-cyan-50/70 py-3 shadow-none dark:border-cyan-900 dark:bg-cyan-950/30">
          <CardContent className="px-5">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
              Total Actions
            </p>
            <p className="mt-1 text-3xl font-semibold">{totalActions}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200/70 bg-amber-50/70 py-3 shadow-none dark:border-amber-900 dark:bg-amber-950/30">
          <CardContent className="px-5">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <KeyRound className="size-4" />
              <p className="text-xs uppercase tracking-[0.16em]">
                Access Profile
              </p>
            </div>
            <p className="mt-1 text-sm font-medium">
              {permissions.length > 0 ? "Configured" : "Not configured"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Permissions</CardTitle>
          <CardDescription>
            Feature-level permissions currently assigned to this role.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {permissions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No permissions assigned.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {permissions.map((perm) => (
                <div
                  key={perm.featureId}
                  className="rounded-2xl border bg-background p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{perm.featureName}</h3>
                    <Badge variant="outline">#{perm.featureId}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(perm.permissions ?? []).map((action) => (
                      <Badge
                        key={action}
                        variant="secondary"
                        className="uppercase"
                      >
                        {action}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
