import { createBrowserRouter } from "react-router-dom";
import UsersPage from "../features/users/pages/usersPage";
import CreateUserPage from "../features/users/pages/createUserPage";
import EditUserPage from "../features/users/pages/editUserPage";
import UserDetailPage from "../features/users/pages/userDetailPage";
import RolesPage from "../features/roles/pages/RolePage";
import CreateRolePage from "../features/roles/pages/createRolePage";
import EditRolePage from "../features/roles/pages/editRolePage";
import RoleDetailPage from "../features/roles/pages/roleDetailPage";
import LoginPage from "../features/auth/pages/loginPage";
import HomePage from "../features/auth/pages/homePage";
import ProfilePage from "../features/auth/pages/profilePage";
import FeaturePage from "../features/features/pages/featurePage";
import DashboardLayout from "../components/layout/dashboardLayout";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { path: "users", element: <UsersPage /> },
      { path: "users/create", element: <CreateUserPage /> },
      { path: "users/:id", element: <UserDetailPage /> },
      { path: "users/:id/edit", element: <EditUserPage /> },
      { path: "roles", element: <RolesPage /> },
      { path: "roles/create", element: <CreateRolePage /> },
      { path: "roles/:id", element: <RoleDetailPage /> },
      { path: "roles/:id/edit", element: <EditRolePage /> },
      { path: "features/:id", element: <FeaturePage /> },
      { path: "profile", element: <ProfilePage /> },
      { index: true, element: <HomePage /> },
    ],
  },
]);
