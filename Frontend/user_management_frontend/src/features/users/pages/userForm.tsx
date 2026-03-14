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
import { AtSign, ContactRound, KeyRound, UserCheck2 } from "lucide-react";
import type { User } from "../types/user.types";
import type { CreateUserRequest } from "../services/userApi";
import { getRoles } from "../../roles/services/roleApi";
import type { Role } from "../../roles/types/role.types";

interface Props {
  initial?: Partial<User>;
  onSubmit: (data: CreateUserRequest) => void;
  submitLabel?: string;
}

export default function UserForm({
  initial = {},
  onSubmit,
  submitLabel = "Save",
}: Props) {
  const [form, setForm] = React.useState<Partial<CreateUserRequest>>({
    name: initial.name || "",
    username: initial.username || "",
    email: initial.email || "",
    password: "",
    roleId: initial.roleId || 0,
    phone: initial.phone || "",
    address: initial.address || "",
    gender: initial.gender ? "male" : "female",
    isActive: initial.isActive ?? true,
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [roles, setRoles] = React.useState<Role[]>([]);

  React.useEffect(() => {
    getRoles().then(setRoles);
  }, []);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.username) errs.username = "Username is required";
    if (!form.email) errs.email = "Email is required";
    else if (!/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/i.test(form.email))
      errs.email = "Invalid email";
    if (!form.password && !initial.id) errs.password = "Password is required";
    if (!form.roleId || form.roleId === 0)
      errs.roleId = "Role must be selected";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const payload: CreateUserRequest = {
      ...form,
      roleId: Number(form.roleId),
      gender: form.gender === "male" ? "male" : "female",
    } as CreateUserRequest;
    onSubmit(payload);
  };

  const roleName = roles.find((role) => role.id === Number(form.roleId))?.name;
  const profileCompletion = [
    form.name,
    form.username,
    form.email,
    form.roleId,
    form.phone,
    form.address,
  ].filter(Boolean).length;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-sky-200/70 bg-sky-50/70 py-4 shadow-none dark:border-sky-900 dark:bg-sky-950/30">
          <CardContent className="px-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">
              Completion
            </p>
            <p className="mt-2 text-3xl font-semibold">{profileCompletion}/6</p>
          </CardContent>
        </Card>
        <Card className="border-cyan-200/70 bg-cyan-50/70 py-4 shadow-none dark:border-cyan-900 dark:bg-cyan-950/30">
          <CardContent className="px-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Selected Role
            </p>
            <p className="mt-2 text-sm font-semibold">
              {roleName ?? "Not selected"}
            </p>
          </CardContent>
        </Card>
        <Card className="border-emerald-200/70 bg-emerald-50/70 py-4 shadow-none dark:border-emerald-900 dark:bg-emerald-950/30">
          <CardContent className="px-5">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
              <UserCheck2 className="size-4" />
              <p className="text-xs font-medium uppercase tracking-[0.18em]">
                Status
              </p>
            </div>
            <p className="mt-2 text-sm font-semibold">
              {form.isActive ? "Active account" : "Inactive account"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ContactRound className="size-5 text-sky-600" />
            <CardTitle>Identity Details</CardTitle>
          </div>
          <CardDescription>
            Basic fields required to identify the user account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <input
              name="name"
              value={form.name || ""}
              onChange={handleChange}
              className={cn(
                "block w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.name ? "border-red-500" : "border-border",
              )}
              placeholder="Full name"
            />
            {errors.name && (
              <p className="text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Username</label>
            <div className="relative">
              <AtSign className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="username"
                value={form.username || ""}
                onChange={handleChange}
                className={cn(
                  "block w-full rounded-xl border px-10 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  errors.username ? "border-red-500" : "border-border",
                )}
                placeholder="username"
              />
            </div>
            {errors.username && (
              <p className="text-xs text-red-600">{errors.username}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={form.email || ""}
              onChange={handleChange}
              className={cn(
                "block w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.email ? "border-red-500" : "border-border",
              )}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium">Password</label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="password"
                type="password"
                value={form.password || ""}
                onChange={handleChange}
                className={cn(
                  "block w-full rounded-xl border px-10 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  errors.password ? "border-red-500" : "border-border",
                )}
                placeholder={
                  initial.id
                    ? "Leave blank to keep current password"
                    : "Set a temporary password"
                }
              />
            </div>
            {errors.password && (
              <p className="text-xs text-red-600">{errors.password}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Access & Contact</CardTitle>
          <CardDescription>
            Assign role and configure contact/profile metadata.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Role</label>
            <select
              name="roleId"
              value={form.roleId || ""}
              onChange={handleChange}
              className={cn(
                "block w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.roleId ? "border-red-500" : "border-border",
              )}
            >
              <option value="">Select a role</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            {errors.roleId && (
              <p className="text-xs text-red-600">{errors.roleId}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Gender</label>
            <select
              name="gender"
              value={form.gender || "male"}
              onChange={handleChange}
              className="block w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Phone</label>
            <input
              name="phone"
              value={form.phone || ""}
              onChange={handleChange}
              className="block w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Phone number"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Address</label>
            <input
              name="address"
              value={form.address || ""}
              onChange={handleChange}
              className="block w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Address"
            />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 px-4 py-3">
            <div>
              <p className="text-sm font-medium">Account Activation</p>
              <p className="text-xs text-muted-foreground">
                Disable this if the user should not be able to log in yet.
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                name="isActive"
                type="checkbox"
                checked={form.isActive ?? false}
                onChange={handleChange}
                className="h-4 w-4"
              />
              Active
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background/80 px-5 py-4">
        <div>
          <p className="text-sm font-medium text-foreground">
            Ready to create this user?
          </p>
          <p className="text-xs text-muted-foreground">
            Review required fields, then save the account.
          </p>
        </div>
        <Button type="submit" size="lg" className="min-w-36">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
