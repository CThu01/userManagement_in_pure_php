<?php


class FeatureMapper
{
    public static function entityToResponseDto(Feature $feature): FeatureResponseDto
    {
        return new FeatureResponseDto($feature->getId(), $feature->getName());
    }

    public static function requestDtoToEntity(FeatureRequestDto $dto): Feature
    {
        return new Feature(null, $dto->getName());
    }


}

?>