<?php

require_once __DIR__ . "/../config/Database.php";
require_once __DIR__ . "/../models/User.php";
require_once __DIR__ . "/../dto/requestDto/UserRequestDto.php";

class UserRepository
{
    private PDO $pdo;
    private UserMapper $userMapper;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
        $this->userMapper = new UserMapper();
    }

    public function findAll(): array
    {
        $stmt = $this->pdo->query("SELECT * FROM user");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $users = [];
        foreach ($rows as $row) {
            $fetchedUser = User::fromArray($row);
            $roleName = (new RoleRepository())->findById($fetchedUser->getRoleId())->getName();
            $users[] = UserMapper::entityToResponseDto($fetchedUser, $roleName);

            // $users[] = $this->userMapper->entityToResponseDto($fetchedUser);
        }
        // var_dump($users);
        return $users;
    }

    public function findByEmail(string $email): User|null
    {
        $stmt = $this->pdo->prepare("SELECT * FROM user WHERE email = ?");
        $stmt->execute([$email]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            throw new IdNotFoundException("User with email $email not found");
        }

        return User::fromArray($row);
    }

    public function save(UserRequestDto $user): User
    {
        $stmt = $this->pdo->prepare("
            INSERT INTO user (name, username, email, password, role_id, phone, address, gender, is_active)
            VALUES ( :name, :username, :email, :password, :roleId, :phone, :address, :gender, :isActive)
        ");

        $stmt->execute([
            "name" => $user->getName(),
            "username" => $user->getUsername(),
            "email" => $user->getEmail(),
            "password" => password_hash($user->getPassword(), PASSWORD_DEFAULT),
            "roleId" => $user->getRoleId(),
            "phone" => $user->getPhone(),
            "address" => $user->getAddress(),
            "gender" => $user->getGender(),
            "isActive" => $user->isActive()
        ]);

        $id = (int) $this->pdo->lastInsertId();

        return $this->findyById($id);
    }

    public function update(UserRequestDto $user, int $id): User
    {
        $stmt = $this->pdo->prepare("
            UPDATE user
            SET name = :name,
                username = :username,
                email = :email,
                password = :password,
                role_id = :roleId,
                phone = :phone,
                address = :address,
                gender = :gender,
                is_active = :isActive
            WHERE id = :id
        ");

        $stmt->execute([
            "id" => $id,
            "name" => $user->getName(),
            "username" => $user->getUsername(),
            "email" => $user->getEmail(),
            "password" => password_hash($user->getPassword(), PASSWORD_DEFAULT),
            "roleId" => $user->getRoleId(),
            "phone" => $user->getPhone(),
            "address" => $user->getAddress(),
            "gender" => $user->getGender(),
            "isActive" => $user->isActive()
        ]);

        return $this->findyById($id);
    }

    public function findyById(int $id): User|null
    {
        $stmt = $this->pdo->prepare("SELECT * FROM user where id= :id");
        $stmt->execute([
            "id" => $id
        ]);

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            throw new IdNotFoundException("User with id $id not found");
        }

        $user = new User(
            $row['id'],
            $row['name'],
            $row['username'],
            $row['email'],
            $row['password'],
            $row['role_id'],
            $row['phone'],
            $row['address'],
            $row['gender'],
            $row['is_active']
        );
        return $user;
    }

    public function delete(int $id): User
    {

        $deletedUser = $this->findyById($id);

        $stmt = $this->pdo->prepare("
            DELETE FROM user WHERE id=:id
        ");

        $stmt->execute(["id" => $id]);

        return $deletedUser;
    }

}

?>