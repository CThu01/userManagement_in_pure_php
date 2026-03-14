<?php
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../repositories/UserRepository.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../exceptions/DataBaseConnectionException.php';
require_once __DIR__ . '/../exceptions/IdNotFoundException.php';
require_once __DIR__ . "/../mappers/UserMapper.php";
require_once __DIR__ . "/../dto/requestDto/LoginRequestDto.php";

// Set content type to JSON
header('Content-Type: application/json');

// Start session if needed for token or something, but for API, maybe use JWT or just session
session_start();

// Function to authenticate user

class AuthController
{

    private UserRepository $userRepository;

    public function __construct()
    {
        $this->userRepository = new UserRepository();
    }
    public function login(LoginRequestDto $loginDto)
    {
        try {
            $email = trim($loginDto->getEmail());
            $password = $loginDto->getPassword();

            $user = $this->userRepository->findByEmail($email);

            if ($user && password_verify($password, $user->getPassword())) {
                // Successful login
                $_SESSION['user_id'] = $user->getId();
                $_SESSION['user_email'] = $user->getEmail();

                $roleName = (new RoleRepository())->findById($user->getRoleId())->getName();
                $responseData = UserMapper::entityToResponseDto($user, $roleName);

                ApiResponse::toJson(
                    $responseData->toArray(),
                    "Login successful",
                    200
                );
            } else {

                ApiResponse::toJson(
                    null,
                    "Invalid email or password",
                    401
                );
            }
        } catch (Exception $e) {
            ApiResponse::toJson(
                null,
                $e->getMessage(),
                500
            );
        }
    }

}





?>