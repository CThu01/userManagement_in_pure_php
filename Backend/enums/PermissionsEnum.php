<?php

enum PermissionsEnum: string
{
    case CREATE = 'create';
    case READ = 'read';
    case UPDATE = 'update';
    case DELETE = 'delete';

    public static function values(): array
    {
        return array_map(fn($permission) => $permission->value, self::cases());
    }

    public static function isvalid(string $permission): bool
    {
        return in_array($permission, self::values(), true);
    }

}


?>