<?php


class UserRequestDto
{
    private string $name;
    private string $username;
    private string $email;
    private string $password;
    private int $roleId;
    private string $phone;
    private string $address;
    private string $gender;
    private bool $isActive;

    // public function __construct(
    //     string $name,
    //     string $username,
    //     string $email,
    //     string $password,
    //     int $roleId,
    //     string $phone,
    //     string $address,
    //     bool $gender,
    //     bool $isActive
    // ) {
    //     $this->name = $name;
    //     $this->username = $username;
    //     $this->email = $email;
    //     $this->password = $password;
    //     $this->roleId = $roleId;
    //     $this->phone = $phone;
    //     $this->address = $address;
    //     $this->gender = $gender;
    //     $this->isActive = $isActive;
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

    public function getUsername(): string
    {
        return $this->username;
    }

    public function setUsername(string $username): self
    {
        $this->username = $username;
        return $this;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function setEmail(string $email): self
    {
        $this->email = $email;
        return $this;
    }

    public function getRoleId(): int
    {
        return $this->roleId;
    }

    public function setRoleId(int $roleId): self
    {
        $this->roleId = $roleId;
        return $this;
    }

    public function getPhone(): string
    {
        return $this->phone;
    }

    public function setPhone(string $phone): self
    {
        $this->phone = $phone;
        return $this;
    }

    public function getAddress(): string
    {
        return $this->address;
    }

    public function setAddress(string $address): self
    {
        $this->address = $address;
        return $this;
    }

    public function getGender(): string
    {
        return $this->gender;
    }

    public function setGender(string $gender): self
    {
        $this->gender = $gender;
        return $this;
    }

    public function isActive(): bool
    {
        return $this->isActive;
    }

    public function setIsActive(bool $isActive): self
    {
        $this->isActive = $isActive;
        return $this;
    }

    public function getPassword(): string
    {
        return $this->password;
    }

    public function setPassword(string $password): self
    {
        $this->password = $password;
        return $this;
    }



}


?>