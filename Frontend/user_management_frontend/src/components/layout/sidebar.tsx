import { NavLink } from "react-router-dom";
import { useAuth } from "./../../hooks/useAuth";
import {
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  Orbit,
  ShieldCheck,
  UserCircle2,
  Users,
} from "lucide-react";

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 px-4 py-3 text-sm rounded-md transition-colors
    hover:bg-gray-100 dark:hover:bg-gray-800
    ${isActive ? "bg-gray-200 dark:bg-gray-700 font-medium" : ""}`;

export default function Sidebar() {
  const { permissions, user, logout } = useAuth();

  const hiddenFeatureNames = new Set(["user management", "role management"]);

  const hasPermission = (featureName: string) => {
    return permissions?.some((p) => p.featureName === featureName) ?? false;
  };

  const getFeatureIcon = (featureName?: string | null) => {
    const name = (featureName ?? "").toLowerCase();

    if (name.includes("dashboard")) return <LayoutDashboard size={16} />;
    if (name.includes("user")) return <Users size={16} />;
    if (name.includes("role")) return <ShieldCheck size={16} />;
    if (name.includes("profile")) return <UserCircle2 size={16} />;
    if (name.includes("report")) return <Briefcase size={16} />;

    return <FolderKanban size={16} />;
  };

  return (
    <nav className="sticky top-0 h-screen w-64 shrink-0 border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex h-full flex-col">
        <div className="px-4 pb-3 pt-4">
          <NavLink
            to="/"
            className="group flex items-center gap-3 rounded-2xl border border-emerald-100 bg-linear-to-r from-emerald-50 to-cyan-50 p-3 transition hover:from-emerald-100 hover:to-cyan-100 dark:border-emerald-900 dark:from-emerald-950/40 dark:to-cyan-950/40 dark:hover:from-emerald-900/50 dark:hover:to-cyan-900/50"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-cyan-500 text-white shadow-sm">
              <Orbit size={18} />
            </div>
            <div>
              <p className="text-base font-semibold leading-tight text-foreground">
                UserMgmt
              </p>
              <p className="text-xs tracking-wide text-muted-foreground">
                Access Control Hub
              </p>
            </div>
          </NavLink>
        </div>

        <ul className="flex-1 space-y-1 overflow-y-auto px-3 pb-3">
          <li>
            <NavLink to="/profile" className={linkClasses}>
              {getFeatureIcon("profile")} User Profile
            </NavLink>
          </li>
          {hasPermission("User Management") && (
            <li>
              <NavLink to="/users" className={linkClasses}>
                {getFeatureIcon("user management")} User Management
              </NavLink>
            </li>
          )}
          {hasPermission("Role Management") && (
            <li>
              <NavLink to="/roles" className={linkClasses}>
                {getFeatureIcon("role management")} Role Management
              </NavLink>
            </li>
          )}
          {permissions
            ?.filter(
              (perm) =>
                !hiddenFeatureNames.has((perm.featureName ?? "").toLowerCase()),
            )
            .map((perm) => (
              <li key={perm.featureId}>
                <NavLink
                  to={`/features/${perm.featureId}`}
                  className={linkClasses}
                >
                  {getFeatureIcon(perm.featureName)}{" "}
                  {perm.featureName ?? "Unknown Feature"}
                </NavLink>
              </li>
            ))}
        </ul>

        <div className="border-t border-gray-200 px-4 py-4 dark:border-gray-800">
          <div className="mb-2 text-xs text-gray-500">
            Logged in as {user?.name}
          </div>
          <button
            onClick={logout}
            className="w-full rounded-lg bg-red-600 px-3 py-2 text-sm text-white transition hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
