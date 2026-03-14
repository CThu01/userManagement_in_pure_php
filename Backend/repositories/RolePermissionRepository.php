<?php

class RolePermissionRepository
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    public function save(int $roleId, int $permissionId): void
    {
        $stmt = $this->pdo->prepare("
            INSERT INTO role_permissions (role_id, permission_id)
            VALUES (?, ?)
        ");
        $stmt->execute([$roleId, $permissionId]);
    }

    public function deleteByRoleId(int $roleId): void
    {
        $stmt = $this->pdo->prepare("DELETE FROM role_permissions WHERE role_id = ?");
        $stmt->execute([$roleId]);
    }

    public function findPermissionIdByRoleId(int $roleId): array
    {
        $stmt = $this->pdo->prepare("SELECT permission_id FROM role_permissions WHERE role_id = ?");
        $stmt->execute([$roleId]);

        $row = $stmt->fetchAll(PDO::FETCH_COLUMN);
        return $row;
    }

    public function findByRoleIdForPermissionsAndFeatures(int $roleId): RoleResponseDto
    {
        $stmt = $this->pdo->prepare("
            SELECT r.id AS role_id, r.name AS role_name, p.id, p.name, p.feature_id, f.name AS feature_name
            FROM permissions p
            JOIN role_permissions rp ON p.id = rp.permission_id
            JOIN features f ON p.feature_id = f.id
            JOIN roles r ON rp.role_id = r.id
            WHERE rp.role_id = ?
        ");
        $stmt->execute([$roleId]);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $permissions = [];
        foreach ($rows as $row) {

            $roleId = $row['role_id'];
            $roleName = $row['role_name'];
            $featureId = $row['feature_id'];
            $featureName = $row['feature_name'];


            $permissions[] = $row['name'];
        }
        return new RoleResponseDto(
            $roleId,
            $roleName,
            (new FeaturePermissionResponseDto(
                $featureId,
                $featureName,
                $permissions
            ))->toArray()
        );
    }
}


?>