<?php

require_once __DIR__ . "/../dto/requestDto/FeatureRequestDto.php";
require_once __DIR__ . "/../dto/responseDto/FeatureResponseDto.php";
require_once __DIR__ . "/../repositories/FeatureRepository.php";
require_once __DIR__ . "/../mappers/FeatureMapper.php";
class FeatureService
{
    private FeatureRepository $repo;

    public function __construct()
    {
        $this->repo = new FeatureRepository();
    }

    public function createFeature(FeatureRequestDto $dto): FeatureResponseDto
    {
        $savedFeature = $this->repo->save($dto);
        return FeatureMapper::entityToResponseDto($savedFeature);
    }

    public function updateFeature(int $id, FeatureRequestDto $dto): FeatureResponseDto
    {
        $this->checkFeatureExist($id);
        $updatedFeature = $this->repo->update($id, $dto);
        return FeatureMapper::entityToResponseDto($updatedFeature);
    }

    public function getAllFeatures(): array
    {
        $features = $this->repo->findAll();

        return $features;
    }

    public function getById(int $id): FeatureResponseDto
    {
        $this->checkFeatureExist($id);

        $feature = $this->repo->findById($id);
        return FeatureMapper::entityToResponseDto($feature);
    }

    public function deleteFeature(int $id): FeatureResponseDto
    {
        $this->checkFeatureExist($id);

        $deletedFeature = $this->repo->delete($id);
        return FeatureMapper::entityToResponseDto($deletedFeature);
    }

    private function checkFeatureExist(int $id): void
    {
        $existingFeature = $this->repo->findById($id);
        if (empty($existingFeature)) {
            throw new IdNotFoundException("Feature id $id not found");
        }
    }

}



?>