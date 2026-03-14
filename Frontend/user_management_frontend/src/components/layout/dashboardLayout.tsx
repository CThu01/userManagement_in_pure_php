import { Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { useAuth } from "./../../hooks/useAuth";
import Sidebar from "./sidebar";

export default function DashboardLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />

      <div className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-7xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
