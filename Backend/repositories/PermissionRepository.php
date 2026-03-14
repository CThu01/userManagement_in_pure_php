<?php

require_once __DIR__ . "/../models/permission.php";

class PermissionRepository
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    // public function existsById(int $id): bool
    // {
    //     $stmt = $this->pdo->prepare("SELECT COUNT(*) FROM permissions WHERE id=?");
    //     $stmt->execute([$id]);
    //     return $stmt->fetchColumn() > 0;
    // }

    public function getPermissionId(int $featureId, string $action): ?int
    {
        $stmt = $this->pdo->prepare("
            SELECT id
            FROM permissions
            WHERE feature_id=:feature_id
            AND name=:name
        ");

        $stmt->execute([
            "feature_id" => $featureId,
            "name" => $action
        ]);

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ? $row['id'] : null;
    }

    public function findById(int $id): Permission
    {
        $stmt = $this->pdo->prepare("SELECT * FROM permissions WHERE id=?");
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            throw new IdNotFoundException("Permission with id $id not found");
        }

        return new Permission($row['id'], $row['name'], $row['feature_id']);
    }

    public function save(string $name, int $featureId): Permission
    {
        $stmt = $this->pdo->prepare("
            INSERT INTO permissions (name, feature_id)
            VALUES (?, ?)
        ");
        $stmt->execute(params: [$name, $featureId]);

        return new Permission(
            (int) $this->pdo->lastInsertId(),
            $name,
            $featureId
        );
    }

    public function deleteByFeatureId(int $featureId): void
    {
        $stmt = $this->pdo->prepare("DELETE FROM permissions WHERE feature_id=?");
        var_dump("Feature ID: " . $featureId);
        $stmt->execute([$featureId]);
    }

    public function deleteById(int $id): void
    {
        $stmt = $this->pdo->prepare("DELETE FROM permissions WHERE id=?");
        $stmt->execute([$id]);
        // return $deletedPermission;    
    }
}


?>