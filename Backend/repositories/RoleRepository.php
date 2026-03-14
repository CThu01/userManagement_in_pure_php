<?php

require_once __DIR__ . "/../models/Role.php";
require_once __DIR__ . "/../config/Database.php";

class RoleRepository
{

    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    public function findRoleAndPermissionById(int $id)
    {
        $stmt = $this->pdo->prepare("
        SELECT r.id, r.name, f.id AS feature_id, f.name AS feature_name, p.name AS permission_name
        FROM roles r
        LEFT JOIN role_permissions rp ON rp.role_id = r.id
        LEFT JOIN permissions p ON p.id = rp.permission_id
        LEFT JOIN features f ON f.id = p.feature_id
        WHERE r.id = :id");
        $stmt->execute([
            "id" => $id
        ]);

        $row = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if (!$row) {
            throw new IdNotFoundException("There is no Role id: $id");
        }

        return $row;
    }

    public function findAllRoles(): array
    {
        $stmt = $this->pdo->query("SELECT * FROM roles");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $roles = [];
        foreach ($rows as $row) {
            $roles[] = new Role($row['id'], $row['name']);
        }

        return $roles;
    }

    public function findById(int $id): Role
    {
        $stmt = $this->pdo->prepare("SELECT * FROM roles WHERE id = ?");
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            throw new IdNotFoundException("There is no Role id: $id");
        }

        return new Role($row['id'], $row['name']);
    }

    public function save(string $name): Role
    {
        $stmt = $this->pdo->prepare("INSERT INTO roles (name) VALUES (?)");
        $stmt->execute([$name]);

        $id = (int) $this->pdo->lastInsertId();

        $savedRole = $this->findById($id);

        return $savedRole;
    }

    public function update(int $id, string $name): Role
    {

        $stmt = $this->pdo->prepare("
        UPDATE roles SET name = :name WHERE id = :id");
        $stmt->execute([
            "name" => $name,
            "id" => $id
        ]);

        return $this->findById($id);
    }

    public function deleteById(int $id): Role
    {
        $deletedRole = $this->findById($id);
        $stmt = $this->pdo->prepare("DELETE FROM roles WHERE id = ?");
        $stmt->execute([$id]);

        return $deletedRole;
    }




}



?>