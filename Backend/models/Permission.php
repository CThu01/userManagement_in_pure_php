<?php

class Permission
{
    public function __construct(
        private ?int $id,
        private string $name,
        private int $featureId
    ) {
    }

    public function getId(): ?int
    {
        return $this->id;
    }
    public function getName(): string
    {
        return $this->name;
    }
    public function getFeatureId(): int
    {
        return $this->featureId;
    }
}


?>