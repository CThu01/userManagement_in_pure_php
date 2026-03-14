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
import { Plus, ShieldCheck, UserCog, Users } from "lucide-react";
import type { User } from "../types/user.types";
import { getUsers, deleteUser } from "../services/userApi";
import { usePermission } from "../../../hooks/usePermission";

export default function UsersPage() {
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(true);
  const { canCreate, canRead, canUpdate, canDelete } = usePermission();

  const load = React.useCallback(() => {
    setLoading(true);
    getUsers()
      .then((u) => {
        console.log("getUsers response:", u);
        setUsers(Array.isArray(u) ? u : []);
      })
      .catch((err) => {
        console.error("getUsers error:", err);
        setUsers([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  React.useEffect(() => {
    load();
  }, [load]);

  const activeUsers = users.filter((user) => user.isActive).length;
  const inactiveUsers = users.length - activeUsers;

  return (
    <div className="min-h-full bg-linear-to-br from-sky-50 via-white to-emerald-50 p-6 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="overflow-hidden border-none shadow-xl">
          <div className="bg-linear-to-r from-sky-600 via-cyan-500 to-emerald-500 px-8 py-10 text-white">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <Badge className="border-white/20 bg-white/15 text-white">
                  User Management
                </Badge>
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                    <Users className="size-6" />
                  </div>
                  <h1 className="text-4xl font-semibold tracking-tight">
                    Manage your user workspace
                  </h1>
                </div>
                <p className="max-w-3xl text-sm text-white/85 sm:text-base">
                  Review accounts, keep roles aligned, and quickly act on the
                  users your team manages every day.
                </p>
              </div>
              {canCreate("User Management") && (
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-sky-700 hover:bg-white/90"
                >
                  <Link to="/users/create">
                    <Plus />
                    New User
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-sky-200/70 bg-sky-50/70 py-4 shadow-none dark:border-sky-900 dark:bg-sky-950/30">
            <CardContent className="px-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">
                Total Users
              </p>
              <p className="mt-2 text-3xl font-semibold">{users.length}</p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200/70 bg-emerald-50/70 py-4 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
            <CardContent className="px-5">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="size-4" />
                <p className="text-xs font-medium uppercase tracking-[0.18em]">
                  Active Accounts
                </p>
              </div>
              <p className="mt-2 text-3xl font-semibold">{activeUsers}</p>
            </CardContent>
          </Card>
          <Card className="border-amber-200/70 bg-amber-50/70 py-4 shadow-none dark:border-amber-900 dark:bg-amber-950/30">
            <CardContent className="px-5">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                <UserCog className="size-4" />
                <p className="text-xs font-medium uppercase tracking-[0.18em]">
                  Inactive Accounts
                </p>
              </div>
              <p className="mt-2 text-3xl font-semibold">{inactiveUsers}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>User Directory</CardTitle>
              <CardDescription>
                Browse, review, and maintain user access from one place.
              </CardDescription>
            </div>
            <Badge variant="outline">
              {loading ? "Refreshing" : `${users.length} records`}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-2xl border">
              <table className="min-w-full divide-y divide-border">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      Status
                    </th>
                    {(canRead("User Management") ||
                      canUpdate("User Management") ||
                      canDelete("User Management")) && (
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
                          3 +
                          (canRead("User Management") ||
                          canUpdate("User Management") ||
                          canDelete("User Management")
                            ? 1
                            : 0)
                        }
                        className="px-6 py-10 text-center text-sm text-muted-foreground"
                      >
                        Loading users...
                      </td>
                    </tr>
                  )}
                  {!loading && users.length === 0 && (
                    <tr>
                      <td
                        colSpan={
                          3 +
                          (canRead("User Management") ||
                          canUpdate("User Management") ||
                          canDelete("User Management")
                            ? 1
                            : 0)
                        }
                        className="px-6 py-10 text-center text-sm text-muted-foreground"
                      >
                        No users found.
                      </td>
                    </tr>
                  )}
                  {!loading &&
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <div className="space-y-1">
                            <p className="font-medium text-foreground">
                              {user.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {user.email}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              @{user.username}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 align-top">
                          <Badge variant="secondary">{user.roleName}</Badge>
                        </td>
                        <td className="px-6 py-4 align-top">
                          <Badge
                            variant={user.isActive ? "success" : "destructive"}
                          >
                            {user.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        {(canRead("User Management") ||
                          canUpdate("User Management") ||
                          canDelete("User Management")) && (
                          <td className="px-6 py-4 align-top">
                            <div className="flex justify-end gap-2">
                              {canRead("User Management") && (
                                <Button asChild variant="outline" size="sm">
                                  <Link to={`/users/${user.id}`}>View</Link>
                                </Button>
                              )}
                              {canUpdate("User Management") && (
                                <Button asChild size="sm">
                                  <Link to={`/users/${user.id}/edit`}>
                                    Edit
                                  </Link>
                                </Button>
                              )}
                              {canDelete("User Management") && (
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handleDelete(user.id)}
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
