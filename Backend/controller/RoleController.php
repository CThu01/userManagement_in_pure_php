<?php

require_once __DIR__ . '/../services/RoleService.php';
require_once __DIR__ . '/../enums/PermissionsEnum.php';

class RoleController
{
    private RoleService $roleService;

    public function __construct()
    {
        $this->roleService = new RoleService();
    }

    public function getByRoleIdApi(int $roleId): void
    {
        $role = $this->roleService->getPermissionsByRoleId($roleId);
        ApiResponse::toJson($role->toArray(), "Role id $roleId found successfully", 200);
    }

    public function getAllRolesApi(): void
    {
        $roles = $this->roleService->getAllRoles();
        $data = array_map(fn($r) => $r->toArray(), $roles);

        ApiResponse::toJson($data, "All roles fetched successfully", 200);
    }

    public function createRoleApi(RoleRequestDto $roleRequestDto): void
    {
        $validationErrors = $this->validateRoleRequest($roleRequestDto);

        if (!empty($validationErrors)) {
            throw new InvalidArgumentException(json_encode($validationErrors), 422);
        }

        $savedRole = $this->roleService->createRole($roleRequestDto);

        ApiResponse::toJson($savedRole->toArray(), "Role created successfully", 201);
    }

    public function deleteRoleApi(int $roleId): void
    {
        $deletedRole = $this->roleService->deleteRole($roleId);

        ApiResponse::toJson(
            $deletedRole->toArray(),
            "Role with id $roleId deleted successfully",
            200
        );
    }

    public function findByRoleIdApi(int $roleId): void
    {
        $role = $this->roleService->findRoleById($roleId);

        ApiResponse::toJson(
            $role->toArray(),
            "Role with id $roleId fetched successfully",
            200
        );
    }

    public function updateRoleApi(int $roleId, RoleRequestDto $roleRequestDto): void
    {
        $validationErrors = $this->validateRoleRequest($roleRequestDto);

        if (!empty($validationErrors)) {
            throw new InvalidArgumentException(json_encode($validationErrors), 422);
        }

        $updatedRole = $this->roleService->updateRole($roleId, $roleRequestDto);

        ApiResponse::toJson(
            $updatedRole->toArray(),
            "Role with id $roleId updated successfully",
            200
        );
    }

    private function validateRoleRequest(RoleRequestDto $dto): array
    {
        $errors = [];

        if (empty($dto->getName())) {
            $errors['name'] = "Role name is required";
        }

        if (empty($dto->getPermissions())) {
            $errors['permissions'] = "Permissions are required";
            return $errors;
        }

        foreach ($dto->getPermissions() as $index => $permission) {

            if (!isset($permission['featureId']) || !is_numeric($permission['featureId'])) {
                $errors["permissions.$index.featureId"] = "featureId must be numeric";
            }

            if (!isset($permission['actions']) || !is_array($permission['actions'])) {
                $errors["permissions.$index.actions"] = "actions must be an array";
            }

            foreach ($permission['actions'] as $actionIndex => $action) {

                if (!PermissionsEnum::isValid($action)) {
                    $errors["permissions.$index.actions.$actionIndex"] =
                        "Invalid action '$action'. Allowed: " .
                        implode(", ", PermissionsEnum::values());
                }

            }

        }

        return $errors;
    }
}
?>