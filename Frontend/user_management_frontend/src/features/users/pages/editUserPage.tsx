import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "./userForm";
import { getUserById, updateUser } from "../services/userApi";
import type { CreateUserRequest } from "../services/userApi";
import type { User } from "../types/user.types";
import { usePermission } from "../../../hooks/usePermission";

export default function EditUserPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = React.useState<User | null>(null);
  const { canUpdate } = usePermission();

  React.useEffect(() => {
    if (!id) return;
    getUserById(Number(id)).then(setUser);
  }, [id]);

  if (!canUpdate("User Management")) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Access Denied
          </h1>
          <p>You don't have permission to edit users.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (data: CreateUserRequest) => {
    if (!id) return;
    try {
      await updateUser(Number(id), data);
      navigate("/users");
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };

  if (!user) return <p>Loading user...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit User</h1>
      <UserForm initial={user} onSubmit={handleSubmit} submitLabel="Update" />
    </div>
  );
}
