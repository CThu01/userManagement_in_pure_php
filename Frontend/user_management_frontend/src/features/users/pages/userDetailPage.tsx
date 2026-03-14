import * as React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { User } from "../types/user.types";
import { getUserById, deleteUser } from "../services/userApi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  PencilLine,
  Trash2,
} from "lucide-react";
import { usePermission } from "../../../hooks/usePermission";

function getInitials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = React.useState<User | null>(null);
  const { canRead, canUpdate, canDelete } = usePermission();

  React.useEffect(() => {
    if (!id) return;
    getUserById(Number(id)).then(setUser);
  }, [id]);

  if (!canRead("User Management")) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Access Denied
          </h1>
          <p>You don't have permission to view users.</p>
        </div>
      </div>
    );
  }

  if (!user) return <p>Loading user...</p>;

  return (
    <div className="space-y-6 p-2 sm:p-4">
      <Card className="overflow-hidden border-none shadow-xl">
        <div className="bg-linear-to-r from-sky-600 via-cyan-500 to-emerald-500 px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="h-16 w-16 border-4 border-white/35 bg-white/10 shadow-md">
                <AvatarFallback className="bg-transparent text-white">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Badge className="border-white/25 bg-white/15 text-white">
                  User Detail
                </Badge>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {user.name}
                </h1>
                <p className="text-sm text-white/85">User ID #{user.id}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {canUpdate("User Management") && (
                <Button
                  asChild
                  className="bg-white text-sky-700 hover:bg-white/90"
                >
                  <Link to={`/users/${user.id}/edit`}>
                    <PencilLine />
                    Edit
                  </Link>
                </Button>
              )}
              {canDelete("User Management") && (
                <Button
                  variant="destructive"
                  className="bg-red-600 text-white hover:bg-red-700"
                  onClick={async () => {
                    if (!window.confirm("Delete this user?")) return;
                    try {
                      await deleteUser(user.id);
                      navigate("/users");
                    } catch (err) {
                      console.error(err);
                      alert("Failed to delete user");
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
                <Link to="/users">
                  <ArrowLeft />
                  Back
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-cyan-200/70 bg-cyan-50/70 py-3 shadow-none dark:border-cyan-900 dark:bg-cyan-950/30">
          <CardContent className="px-5">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
              Role
            </p>
            <p className="mt-1 text-xl font-semibold">{user.roleName}</p>
          </CardContent>
        </Card>
        <Card className="border-emerald-200/70 bg-emerald-50/70 py-3 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
          <CardContent className="px-5">
            <p className="text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
              Account Status
            </p>
            <p className="mt-1 text-xl font-semibold">
              {user.isActive ? "Active" : "Inactive"}
            </p>
          </CardContent>
        </Card>
        <Card className="border-amber-200/70 bg-amber-50/70 py-3 shadow-none dark:border-amber-900 dark:bg-amber-950/30">
          <CardContent className="px-5">
            <p className="text-xs uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
              Gender
            </p>
            <p className="mt-1 text-xl font-semibold">
              {user.gender ? "Male" : "Female"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Identity</CardTitle>
            <CardDescription>Core user identity information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Username
              </p>
              <p className="mt-1 font-medium">@{user.username}</p>
            </div>
            <div className="rounded-xl border p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Email
              </p>
              <p className="mt-1 flex items-center gap-2 font-medium">
                <Mail className="size-4 text-cyan-600" />
                {user.email}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Contact</CardTitle>
            <CardDescription>
              Primary contact details for this user.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Phone
              </p>
              <p className="mt-1 flex items-center gap-2 font-medium">
                <Phone className="size-4 text-emerald-600" />
                {user.phone || "-"}
              </p>
            </div>
            <div className="rounded-xl border p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Address
              </p>
              <p className="mt-1 flex items-start gap-2 font-medium">
                <MapPin className="mt-0.5 size-4 text-amber-600" />
                <span>{user.address || "-"}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
