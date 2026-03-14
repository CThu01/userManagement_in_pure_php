<?php

class PermissionService
{
    private PermissionRepository $permissionRepo;
    private FeatureRepository $featureRepo;

    public function __construct()
    {
        $this->permissionRepo = new PermissionRepository();
        $this->featureRepo = new FeatureRepository();
    }

    public function createPermission(string $name, int $featureId): PermissionResponseDto
    {

        if (!$this->featureRepo->findById($featureId)) {
            throw new IdNotFoundException("Feature id $featureId does not exist");
        }

        $permission = $this->permissionRepo->save($name, $featureId);

        return new PermissionResponseDto($permission->getId(), $permission->getName());
    }
}


?>