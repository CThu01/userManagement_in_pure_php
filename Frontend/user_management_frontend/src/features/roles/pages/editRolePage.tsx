import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import RoleForm from "./roleForm";
import { getRoleById, updateRole } from "../services/roleApi";
import type { RoleRequest } from "../services/roleApi";
import type { RoleResponse } from "../services/roleApi";
import { usePermission } from "../../../hooks/usePermission";

export default function EditRolePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [role, setRole] = React.useState<RoleResponse | null>(null);
  const { canUpdate } = usePermission();

  React.useEffect(() => {
    if (!id) return;
    getRoleById(Number(id)).then(setRole);
  }, [id]);

  if (!canUpdate("Role Management")) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Access Denied
          </h1>
          <p>You don't have permission to edit roles.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (data: RoleRequest) => {
    if (!id) return;
    try {
      await updateRole(Number(id), data);
      navigate("/roles");
    } catch (err) {
      console.error(err);
      const e = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      const msg =
        e.response?.data?.message ?? e.message ?? "Failed to update role";
      alert(msg);
    }
  };

  if (!role) return <p>Loading role...</p>;

  // transform to RoleRequest shape
  const initial: Partial<RoleRequest> = {
    name: role.name,
    permissions: role.permissions.map((p) => ({
      featureId: p.featureId,
      actions: p.permissions.map((a) => a.toLowerCase()),
    })),
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Role</h1>
      <RoleForm
        initial={initial}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </div>
  );
}
