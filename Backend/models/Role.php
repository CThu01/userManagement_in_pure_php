<?php


class Role
{

    private int $id;
    private string $name;

    public function __construct(?int $id = null, string $name)
    {
        $this->id = $id;
        $this->name = $name;
    }

    public function toArray(): array
    {
        return [
            "id" => $this->id,
            "name" => $this->name
        ];
    }

    public function getId(): int
    {
        return $this->id;
    }

    public function getName(): string
    {
        return $this->name;
    }


}


?>