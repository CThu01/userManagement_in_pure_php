<?php

class PermissionMapper
{
    public function toEntity(array $data): Permission
    {
        return new Permission(
            id: $data['id'] ?? null,
            name: $data['name'],
            featureId: $data['feature_id']
        );
    }
}




?>