<?php

require_once __DIR__ . '/../services/FeatureService.php';
class FeatureController
{
    private FeatureService $featureService;

    public function __construct()
    {
        $this->featureService = new FeatureService();
    }

    public function createFeatureApi(FeatureRequestDto $featureRequestDto): void
    {
        if (empty($featureRequestDto->getName()) || strlen($featureRequestDto->getName()) < 3) {
            throw new InvalidArgumentException("Feature name cannot be empty or less than 3 characters", 422);
        }
        $feature = $this->featureService->createFeature($featureRequestDto);
        ApiResponse::toJson($feature->toArray(), "Feature created successfully", 201);
    }

    public function getAllFeaturesApi(): void
    {
        $features = $this->featureService->getAllFeatures();
        $data = array_map(fn($f) => $f->toArray(), $features);

        ApiResponse::toJson($data, "All features fetched successfully", 200);
    }

    public function getFeatureByIdApi(int $id): FeatureResponseDto
    {
        return $this->featureService->getById($id);
    }

    public function updateFeatureApi(FeatureRequestDto $featureRequestDto, int $id): void
    {
        if (empty($featureRequestDto->getName()) || strlen($featureRequestDto->getName()) < 3) {
            throw new InvalidArgumentException("Feature name cannot be empty or less than 3 characters", 422);
        }
        $updatedFeature = $this->featureService->updateFeature($id, $featureRequestDto);
        ApiResponse::toJson($updatedFeature->toArray(), "Feature updated successfully", 200);
    }

    public function deleteFeatureApi(int $id): void
    {
        if (empty($id)) {
            throw new InvalidArgumentException("Feature id cannot be empty", 422);
        }
        $deletedFeature = $this->featureService->deleteFeature($id);
        ApiResponse::toJson($deletedFeature->toArray(), "Feature deleted successfully", 200);
    }
}



?>