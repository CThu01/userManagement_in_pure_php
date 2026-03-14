<?php

require_once __DIR__ . '/../services/PermissionService.php';
class PermissionController
{
    private PermissionService $permissionService;

    public function __construct()
    {
        $this->permissionService = new PermissionService();
    }

    public function createPermissionApi(string $name, int $featureId): PermissionResponseDto
    {
        return $this->permissionService->createPermission($name, $featureId);
    }
}
?>