<?php


require_once __DIR__ . "/../dto/responseDto/FeaturerPermissionResponseDto.php";
require_once __DIR__ . "/../repositories/RoleRepository.php";
require_once __DIR__ . "/../repositories/PermissionRepository.php";
require_once __DIR__ . "/../repositories/RolePermissionRepository.php";
require_once __DIR__ . "/../dto/responseDto/RoleResponseDto.php";
require_once __DIR__ . "/../repositories/FeatureRepository.php";


class RoleService
{
    private RoleRepository $roleRepo;
    private PermissionRepository $permissionRepo;

    private FeatureRepository $featureRepo;
    private RolePermissionRepository $rolePermissionRepo;

    public function __construct()
    {
        $this->roleRepo = new RoleRepository();
        $this->permissionRepo = new PermissionRepository();
        $this->rolePermissionRepo = new RolePermissionRepository();
        $this->featureRepo = new FeatureRepository();
    }


    # Role Response Example
// {
//   "id": 1,
//   "name": "Admin",
//   "permissions": [
//     {
//       "featureId": "12",
//       "name ": "User",
//       "actions": ["create","read","update","delete"]
//     },
//     {
//       "featureId": "13",
//       "name ": "Product",
//       "actions": ["read"]
//     }
//   ]
// }
    public function getPermissionsByRoleId(int $roleId): RoleResponseDto
    {
        $permissions = $this->rolePermissionRepo->findByRoleIdForPermissionsAndFeatures($roleId);

        return $permissions;
    }

    public function getAllRoles(): array
    {
        return $this->roleRepo->findAllRoles();
    }

    public function createRole(RoleRequestDto $dto): RoleResponseDto
    {
        # saving a role
        $role = $this->roleRepo->save($dto->getName());

        $permissionDto = $this->assignRoleToPermissions($role->getId(), $dto);

        return new RoleResponseDto(
            $role->getId(),
            $role->getName(),
            $permissionDto
        );
    }

    public function findRoleById(int $id): RoleResponseDto
    {
        $rows = $this->roleRepo->findRoleAndPermissionById($id);
        if (!$rows) {
            throw new IdNotFoundException("Role id $id not found");
        }

        $role = new RoleResponseDto(
            $rows[0]['id'],
            $rows[0]['name'],
            []
        );

        $features = [];

        foreach ($rows as $row) {
            $featureId = $row['feature_id'];
            if (!isset($features[$featureId])) {
                $features[$featureId] = [
                    "featureId" => $featureId,
                    "featureName" => $row['feature_name'],
                    "permissions" => []
                ];
            }

            if ($row['permission_name']) {
                $features[$featureId]['permissions'][] = strtoupper($row['permission_name']);
            }
        }

        $role->setPermissions(array_values($features));

        return $role;
    }

    public function updateRole(int $roleId, RoleRequestDto $dto): RoleResponseDto
    {
        # 1 check role existence
        $role = $this->roleRepo->findById($roleId);

        if (!$role) {
            throw new IdNotFoundException("Role id $roleId not found");
        }

        # 2 update role name
        $updatedRole = $this->roleRepo->update($roleId, $dto->getName());

        # 3 remove old permissions 
        $permissionIds = $this->rolePermissionRepo->findPermissionIdByRoleId($roleId);
        foreach ($permissionIds as $permissionId) {
            $this->permissionRepo->deleteById($permissionId);
        }

        # 4 remove old role_permissions
        $this->rolePermissionRepo->deleteByRoleId($roleId);

        $permissionsOutput = $this->assignRoleToPermissions($roleId, $dto);

        return new RoleResponseDto(
            $updatedRole->getId(),
            $updatedRole->getName(),
            $permissionsOutput
        );
    }

    public function deleteRole(int $roleId): Role
    {
        $role = $this->roleRepo->findById($roleId);
        if (!$role) {
            throw new IdNotFoundException("Role id $roleId not found");
        }

        $permissionIds = $this->rolePermissionRepo->findPermissionIdByRoleId($roleId);
        foreach ($permissionIds as $permissionId) {
            $this->permissionRepo->deleteById($permissionId);
        }

        return $this->roleRepo->deleteById(id: $roleId);
    }

    private function assignRoleToPermissions(int $roleId, RoleRequestDto $dto): array
    {

        foreach ($dto->getPermissions() as $permissionData) {

            $featureId = $permissionData['featureId'];
            $actions = $permissionData['actions'];

            # validate feature
            $feature = $this->featureRepo->findById($featureId);
            if (!$feature) {
                throw new IdNotFoundException("Feature id $featureId not found");
            }

            $actionOutputName = [];

            foreach ($actions as $action) {

                # validate enum
                $permissionEnumValue = PermissionsEnum::from($action)->value;

                # create or fetch permission
                $permission = $this->permissionRepo->save($permissionEnumValue, $featureId);

                # assign role_permission
                $this->rolePermissionRepo->save($roleId, $permission->getId());

                $actionOutputName[] = PermissionsEnum::from($permission->getName())->name;
            }

            $permissionsOutput[] = (new FeaturePermissionResponseDto(
                $feature->getId(),
                $feature->getName(),
                $actionOutputName
            ))->toArray();
        }

        return $permissionsOutput;
    }



}


?>