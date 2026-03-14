<?php

class PermissionResponseDto
{

    private ?int $id;
    private string $name;
    public function __construct()
    {

    }

    public function toArray(): array
    {
        return [
            "id" => $this->id,
            "name" => $this->name
        ];
    }

    public function getId(): ?int
    {
        return $this->id;
    }
    public function getName(): string
    {
        return $this->name;
    }

}
