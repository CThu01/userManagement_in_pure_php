<?php

// {
//   "name":"Admin",
//   "permissions":[
//      {
//        "featureId":1,
//        "actions":["create","read","update","delete"]
//      },
//      {
//        "featureId":2,
//        "actions":["read"]
//      }
//   ]
// }

class RoleRequestDto
{
    private string $name;
    private array $permissions;

    public function __construct()
    {

    }

    // public function __construct(string $name, array $permissions)
    // {
    //     $this->name = $name;
    //     $this->permissions = $permissions;
    // }

    public function getName(): string
    {
        return $this->name;
    }

    public function setName(string $name): self
    {
        $this->name = $name;
        return $this;
    }

    public function getPermissions(): array
    {
        return $this->permissions;
    }

    public function setPermissions(array $permissions): self
    {
        $this->permissions = $permissions;
        return $this;
    }
}



?>