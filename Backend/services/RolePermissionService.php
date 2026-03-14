<?php


class RolePermissionService
{
    private RoleRepository $roleRepo;
    private PermissionRepository $permissionRepo;
    private RolePermissionRepository $repo;

    public function __construct()
    {
        $this->roleRepo = new RoleRepository();
        $this->permissionRepo = new PermissionRepository();
        $this->repo = new RolePermissionRepository();
    }

    public function assign(int $roleId, int $permissionId): void
    {
        if (!$this->roleRepo->findById($roleId)) {
            throw new IdNotFoundException("Role id $roleId does not exist");
        }

        if (!$this->permissionRepo->findById($permissionId)) {
            throw new IdNotFoundException("Permission id $permissionId does not exist");
        }

        $this->repo->save($roleId, $permissionId);
    }
}



?>