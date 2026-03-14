<?php

class UserResponseDto
{
    private ?int $id;
    private string $name;
    private string $username;
    private string $email;
    private int $roleId;
    private ?string $roleName;
    private string $phone;
    private string $address;
    private string $gender;
    private bool $isActive;

    public function __construct(
        ?int $id,
        string $name,
        string $username,
        string $email,
        int $roleId,
        ?string $roleName,
        string $phone,
        string $address,
        string $gender,
        bool $isActive
    ) {
        $this->id = $id;
        $this->name = $name;
        $this->username = $username;
        $this->email = $email;
        $this->roleId = $roleId;
        $this->roleName = $roleName;
        $this->phone = $phone;
        $this->address = $address;
        $this->gender = $gender;
        $this->isActive = $isActive;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'username' => $this->username,
            'email' => $this->email,
            'roleId' => $this->roleId,
            'roleName' => $this->roleName,
            'phone' => $this->phone,
            'address' => $this->address,
            'gender' => $this->gender,
            'isActive' => $this->isActive
        ];
    }

    public function getId(): ?int
    {
        return $this->id;
    }


}



?>