import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck, Sparkles } from "lucide-react";
import RoleForm from "./roleForm";
import { createRole } from "../services/roleApi";
import type { RoleRequest } from "../services/roleApi";
import { usePermission } from "../../../hooks/usePermission";

export default function CreateRolePage() {
  const navigate = useNavigate();
  const { canCreate } = usePermission();

  if (!canCreate("Role Management")) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <Card className="border-red-200 bg-red-50/80 shadow-sm dark:border-red-900 dark:bg-red-950/30">
          <CardHeader>
            <CardTitle className="text-2xl text-red-700 dark:text-red-300">
              Access Denied
            </CardTitle>
            <CardDescription>
              You don't have permission to create roles.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleSubmit = async (data: RoleRequest) => {
    try {
      await createRole(data);
      navigate("/roles");
    } catch (err) {
      console.error(err);
      alert("Failed to create role");
    }
  };

  return (
    <div className="min-h-full bg-linear-to-br from-emerald-50 via-white to-cyan-50 p-6 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden border-none shadow-xl">
          <div className="bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-10 text-white">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                <ShieldCheck className="size-6" />
              </div>
              <Badge className="border-white/20 bg-white/15 text-white">
                Role Management
              </Badge>
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight">
              Create a role with precise access rules
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
              Define the role name, choose the right features, and assign only
              the actions this role should be allowed to perform.
            </p>
          </div>
          <CardContent className="px-6 py-6 sm:px-8">
            <RoleForm onSubmit={handleSubmit} submitLabel="Create Role" />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-emerald-600" />
                <CardTitle>Design Principles</CardTitle>
              </div>
              <CardDescription>
                Keep each role focused so permission boundaries stay simple and
                maintainable.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-xl border bg-background/80 p-4">
                Use clear names like{" "}
                <span className="font-medium text-foreground">Accountant</span>,{" "}
                <span className="font-medium text-foreground">
                  Support Agent
                </span>
                , or{" "}
                <span className="font-medium text-foreground">
                  Operations Lead
                </span>
                .
              </div>
              <div className="rounded-xl border bg-background/80 p-4">
                Prefer the minimum required permissions for each feature instead
                of granting all actions by default.
              </div>
              <div className="rounded-xl border bg-background/80 p-4">
                Group related capabilities together so the role is easy to audit
                later.
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Recommended Flow</CardTitle>
              <CardDescription>
                A quick structure for creating consistent roles.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  1
                </span>
                <div>
                  <p className="font-medium">Name the role clearly</p>
                  <p className="text-muted-foreground">
                    Pick a business-oriented title instead of a generic one.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-cyan-100 font-semibold text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
                  2
                </span>
                <div>
                  <p className="font-medium">Choose feature access</p>
                  <p className="text-muted-foreground">
                    Only enable actions this role genuinely needs to perform.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-amber-100 font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  3
                </span>
                <div>
                  <p className="font-medium">Review before saving</p>
                  <p className="text-muted-foreground">
                    Scan the permission matrix once to avoid over-granting
                    access.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
