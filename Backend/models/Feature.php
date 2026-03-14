<?php


class Feature
{
    private ?int $id;
    private string $name;

    public function __construct(?int $id, string $name)
    {
        $this->id = $id;
        $this->name = $name;
    }

    public function getId(): ?int
    {
        return $this->id;
    }
    public function getName(): string
    {
        return $this->name;
    }

    public static function fromArray(array $row): self
    {
        return new self($row['id'], $row['name']);
    }
}



?>