import React from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "./../../../hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LockKeyhole, Orbit, Sparkles } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await authLogin(email, password);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-cyan-50 via-white to-emerald-50 p-4 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 sm:p-8">
      <div className="pointer-events-none absolute -left-16 top-14 size-64 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 size-72 rounded-full bg-emerald-300/30 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="hidden border-none bg-transparent py-0 shadow-none lg:block">
          <CardContent className="space-y-8 px-0">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white/75 px-4 py-3 backdrop-blur-sm dark:border-emerald-900 dark:bg-slate-900/60">
              <div className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-cyan-500 text-white shadow-sm">
                <Orbit size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">UserMgmt</p>
                <p className="text-xs text-muted-foreground">
                  Secure Access Platform
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Badge className="border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-200">
                Authentication
              </Badge>
              <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100">
                Welcome back. Let&apos;s get you into your workspace.
              </h1>
              <p className="max-w-lg text-base text-slate-600 dark:text-slate-300">
                Manage users, roles, and feature permissions with confidence
                using your centralized access control dashboard.
              </p>
            </div>

            <div className="grid max-w-xl gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border bg-white/80 p-4 shadow-sm dark:bg-slate-900/60">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Security
                </p>
                <p className="mt-2 font-medium">
                  Role-based access enforcement
                </p>
              </div>
              <div className="rounded-2xl border bg-white/80 p-4 shadow-sm dark:bg-slate-900/60">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Control
                </p>
                <p className="mt-2 font-medium">
                  Feature-level permission matrix
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/60 bg-white/90 py-0 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
          <CardHeader className="space-y-3 border-b px-8 py-8">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-300">
              <Sparkles className="size-4" />
              <span className="text-xs font-medium uppercase tracking-[0.16em]">
                Sign In
              </span>
            </div>
            <CardTitle className="text-3xl">Access Your Account</CardTitle>
            <CardDescription>
              Enter your credentials to continue to the management dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm shadow-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm shadow-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full gap-2"
              >
                <LockKeyhole className="size-4" />
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
