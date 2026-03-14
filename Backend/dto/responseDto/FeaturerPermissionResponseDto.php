<?php

class FeaturePermissionResponseDto
{
    private ?int $featureId;
    private string $featureName;
    private array $permissions;

    public function __construct(?int $featureId, string $featureName, array $permissions)
    {
        $this->featureId = $featureId;
        $this->featureName = $featureName;
        $this->permissions = $permissions;
    }

    public function toArray(): array
    {
        return [
            "featureId" => $this->featureId,
            "featureName" => $this->featureName,
            "permissions" => $this->permissions
        ];
    }

    public function getFeatureId(): ?int
    {
        return $this->featureId;
    }

    public function getFeatureName(): string
    {
        return $this->featureName;
    }

    public function getPermissions(): array
    {
        return $this->permissions;
    }
}
?>