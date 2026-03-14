<?php

require_once __DIR__ . "/../core/ApiResponse.php";
require_once __DIR__ . "/../services/UserServices.php";
require_once __DIR__ . "/../dto/requestDto/UserRequestDto.php";

class UserController
{
    private UserService $userService;

    public function __construct()
    {
        $this->userService = new UserService();
    }

    public function getAllUserApi()
    {
        $user = $this->userService->getAllUsers();
        $data = array_map(fn($u): mixed => $u->toArray(), $user);

        ApiResponse::toJson(
            $data,
            "All users fetched successfully",
            200
        );
    }

    public function getByIdApi($id)
    {
        $user = $this->userService->getById($id);

        ApiResponse::toJson(
            $user->toArray(),
            "User $id fetched successfully",
            200
        );
    }

    public function createUserApi(UserRequestDto $user): void
    {
        $requiredFileds = $this->validateuser($user);

        if (!empty($requiredFileds)) {
            throw new InvalidArgumentException(json_encode($requiredFileds), 422);
        }

        $user = $this->userService->createUser($user);

        ApiResponse::toJson(
            $user->toArray(),
            "user is created Successfully",
            201
        );
    }

    public function updateUserApi(UserRequestDto $user, int $id)
    {
        $user = $this->userService->updateUser($user, $id);

        ApiResponse::toJson(
            $user->toArray(),
            "User is successfully updated",
            200
        );
    }

    public function deleteUserApi($id)
    {
        $user = $this->userService->deleteUser($id);
        $userId = $user->getId();
        ApiResponse::toJson(
            $user->toArray(),
            "user id $userId is deleted successfully",
            200
        );
    }

    private function validateUser(UserRequestDto $data): array
    {
        $errors = [];

        $requiredFields = [
            "email" => $data->getEmail(),
            "password" => $data->getPassword(),
            "username" => $data->getUsername(),
            "role_id" => $data->getRoleId(),
            "address" => $data->getAddress(),
            "name" => $data->getName(),
            "is_active" => $data->isActive()
        ];

        foreach ($requiredFields as $field => $value) {
            if (!isset($value) || $value === '') {
                $errors[$field] = "$field is required";
            }
        }

        if (isset($requiredFields['email']) && !filter_var($requiredFields['email'], FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = "Invalid email format";
        }

        if (isset($requiredFields['password']) && strlen($requiredFields['password']) < 6) {
            $errors['password'] = "Password must be at least 6 characters";
        }

        if (isset($requiredFields['role_id']) && !is_numeric($requiredFields['role_id'])) {
            $errors['role_id'] = "role_id must be numeric";
        }

        if (isset($requiredFields['is_active']) && !in_array($requiredFields['is_active'], [0, 1, true, false], true)) {
            $errors['is_active'] = "is_active must be boolean (0 or 1)";
        }

        return $errors;
    }





}







?>