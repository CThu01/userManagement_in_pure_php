<?php

require_once __DIR__ . "/../dto/requestDto/UserRequestDto.php";
require_once __DIR__ . "/../dto/responseDto/UserResponseDto.php";

class UserMapper
{

    public static function requestDtoToEntity(UserRequestDto $dto): User
    {
        return new User(
            null,
            $dto->getName(),
            $dto->getUsername(),
            $dto->getEmail(),
            password_hash($dto->getPassword(), PASSWORD_BCRYPT),
            $dto->getRoleId(),
            $dto->getPhone(),
            $dto->getAddress(),
            $dto->getGender(),
            $dto->isActive()
        );
    }

    public static function entityToResponseDto(User $user, string $roleName): UserResponseDto
    {
        return new UserResponseDto(
            $user->getId(),
            $user->getName(),
            $user->getUsername(),
            $user->getEmail(),
            $user->getRoleId(),
            $roleName,
            $user->getPhone(),
            $user->getAddress(),
            $user->getGender(),
            $user->isActive()
        );
    }


}



?>