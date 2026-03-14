<?php

require_once __DIR__ . "/../repositories/UserRepository.php";
require_once __DIR__ . "/../dto/requestDto/UserRequestDto.php";
require_once __DIR__ . "/../repositories/RoleRepository.php";
require_once __DIR__ . "/../mappers/UserMapper.php";

class UserService
{
    private UserRepository $userRepo;
    private RoleRepository $roleRepo;

    public function __construct()
    {
        $this->userRepo = new UserRepository();
        $this->roleRepo = new RoleRepository();
    }

    public function getAllUsers(): array
    {
        return $this->userRepo->findAll();
    }

    public function createUser(UserRequestDto $user): UserResponseDto
    {
        $this->checkRoleExit($user->getRoleId());
        $savedUser = $this->userRepo->save($user);

        $roleName = $this->roleRepo->findById($user->getRoleId())->getName();

        // echo "Saved user: " . $savedUser;
        return UserMapper::entityToResponseDto($savedUser, $roleName);
    }

    public function getById($id): UserResponseDto
    {
        $existingUser = $this->userRepo->findyById($id);
        $roleName = $this->roleRepo->findById($existingUser->getRoleId())->getName();
        return UserMapper::entityToResponseDto($existingUser, $roleName);
    }

    public function updateUser(UserRequestDto $user, int $id): UserResponseDto
    {
        $this->checkRoleExit($user->getRoleId());

        $existingUser = $this->userRepo->findyById($id);

        if (!$existingUser) {
            throw new IdNotFoundException("User with id {$id} not found");
        }

        $updatedUser = $this->userRepo->update($user, $id);
        $roleName = $this->roleRepo->findById($updatedUser->getRoleId())->getName();
        return UserMapper::entityToResponseDto($updatedUser, $roleName);
    }

    public function deleteUser(int $id): UserResponseDto
    {
        $deleteduser = $this->userRepo->delete($id);
        $roleName = $this->roleRepo->findById($deleteduser->getRoleId())->getName();
        return UserMapper::entityToResponseDto($deleteduser, $roleName);
    }

    private function checkRoleExit(int $roleIdFromRequest)
    {
        $roleId = $this->roleRepo->findById($roleIdFromRequest);
        if (empty($roleId)) {
            throw new IdNotFoundException("Role with id {$roleIdFromRequest} not found");
        }

    }


}



?>