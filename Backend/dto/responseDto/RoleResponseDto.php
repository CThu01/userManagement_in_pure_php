<?php

class RoleResponseDto
{
    private ?int $id;
    private string $name;
    private array $permissions;

    public function __construct(?int $id, string $name, array $permissions)
    {
        $this->id = $id;
        $this->name = $name;
        $this->permissions = $permissions;
    }

    public function setPermissions(array $permissions): void
    {
        $this->permissions = $permissions;
    }

    public function toArray(): array
    {
        return [
            "id" => $this->id,
            "name" => $this->name,
            "permissions" =>
                $this->permissions

        ];
    }
}



?>