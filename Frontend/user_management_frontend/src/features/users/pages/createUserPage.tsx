import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sparkles, UserPlus, UsersRound } from "lucide-react";
import UserForm from "./userForm";
import type { CreateUserRequest } from "../services/userApi";
import { createUser } from "../services/userApi";
import { usePermission } from "../../../hooks/usePermission";

export default function CreateUserPage() {
  const navigate = useNavigate();
  const { canCreate } = usePermission();

  if (!canCreate("User Management")) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <Card className="border-red-200 bg-red-50/80 shadow-sm dark:border-red-900 dark:bg-red-950/30">
          <CardHeader>
            <CardTitle className="text-2xl text-red-700 dark:text-red-300">
              Access Denied
            </CardTitle>
            <CardDescription>
              You don't have permission to create users.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleSubmit = async (data: CreateUserRequest) => {
    try {
      await createUser(data);
      navigate("/users");
    } catch (err) {
      console.error(err);
      alert("Failed to create user");
    }
  };

  return (
    <div className="min-h-full bg-linear-to-br from-sky-50 via-white to-emerald-50 p-6 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden border-none shadow-xl">
          <div className="bg-linear-to-r from-sky-600 via-cyan-500 to-emerald-500 px-8 py-10 text-white">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                <UserPlus className="size-6" />
              </div>
              <Badge className="border-white/20 bg-white/15 text-white">
                User Management
              </Badge>
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight">
              Create a new user account with confidence
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
              Capture account details, assign the right role, and activate users
              with clear access boundaries from day one.
            </p>
          </div>
          <CardContent className="px-6 py-6 sm:px-8">
            <UserForm onSubmit={handleSubmit} submitLabel="Create User" />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2">
                <UsersRound className="size-5 text-sky-600" />
                <CardTitle>Onboarding Notes</CardTitle>
              </div>
              <CardDescription>
                Keep user records clean and predictable for easier
                administration.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-xl border bg-background/80 p-4">
                Use a professional full name and a unique username with no
                spaces.
              </div>
              <div className="rounded-xl border bg-background/80 p-4">
                Assign the most suitable role to avoid excessive permissions.
              </div>
              <div className="rounded-xl border bg-background/80 p-4">
                Set inactive for accounts that should not log in immediately.
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-emerald-600" />
                <CardTitle>Recommended Flow</CardTitle>
              </div>
              <CardDescription>
                A quick checklist for consistent user creation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-sky-100 font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  1
                </span>
                <div>
                  <p className="font-medium">Enter identity details</p>
                  <p className="text-muted-foreground">
                    Name, username, and email should be complete and accurate.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  2
                </span>
                <div>
                  <p className="font-medium">Assign role and contact data</p>
                  <p className="text-muted-foreground">
                    Make sure permissions match the user&apos;s
                    responsibilities.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-xl border p-4">
                <span className="flex size-7 items-center justify-center rounded-full bg-amber-100 font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  3
                </span>
                <div>
                  <p className="font-medium">Review and create</p>
                  <p className="text-muted-foreground">
                    Confirm required fields and save the account.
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
