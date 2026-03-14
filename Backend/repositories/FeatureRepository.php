<?php

require_once __DIR__ . "/../models/Feature.php";
class FeatureRepository
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    // public function findById(int $id): bool
    // {
    //     $stmt = $this->pdo->prepare("SELECT COUNT(*) FROM features WHERE id = ?");
    //     $stmt->execute([$id]);
    //     return $stmt->fetchColumn() > 0;
    // }

    public function save(FeatureRequestDto $dto): Feature
    {
        $stmt = $this->pdo->prepare("INSERT INTO features (name) VALUES (?)");
        $stmt->execute([$dto->getName()]);

        return $this->findById((int) $this->pdo->lastInsertId());
    }

    public function findById(int $id): Feature
    {
        $stmt = $this->pdo->prepare("SELECT * FROM features WHERE id = ?");
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            throw new IdNotFoundException("Feature with id $id not found");
        }

        return new Feature($row['id'], $row['name']);
    }

    public function findAll(): array
    {
        $rows = $this->pdo->query("SELECT * FROM features")->fetchAll(PDO::FETCH_ASSOC);
        $features = [];
        foreach ($rows as $row) {

            $featureResult = new Feature($row["id"], $row["name"]);
            $features[] = FeatureMapper::entityToResponseDto($featureResult);
        }
        return $features;
    }

    public function update(int $id, FeatureRequestDto $dto): Feature
    {
        $stmt = $this->pdo->prepare("UPDATE features SET name=? WHERE id=?");
        $stmt->execute([$dto->getName(), $id]);
        return $this->findById($id);
    }

    public function delete(int $id): Feature
    {
        $deletedFeature = $this->findById($id);
        $stmt = $this->pdo->prepare("DELETE FROM features WHERE id=?");
        $stmt->execute([$id]);
        return $deletedFeature;
    }
}

?>