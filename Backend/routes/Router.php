<?php

require_once __DIR__ . "/../controller/UserController.php";
require_once __DIR__ . "/../controller/FeatureController.php";
require_once __DIR__ . "/../controller/RoleController.php";
require_once __DIR__ . "/../dto/requestDto/RoleRequestDto.php";
require_once __DIR__ . "/../dto/requestDto/UserRequestDto.php";
class Router
{
    private array $routes = [];

    public function get($uri, $action)
    {
        $this->addRoute('GET', $uri, $action);
    }
    public function post($uri, $action)
    {
        $this->addRoute('POST', $uri, $action);
    }
    public function put($uri, $action)
    {
        $this->addRoute('PUT', $uri, $action);
    }
    public function delete($uri, $action)
    {
        $this->addRoute('DELETE', $uri, $action);
    }

    private function addRoute($method, $uri, $action)
    {
        $this->routes[] = compact('method', 'uri', 'action');
    }

    public function dispatch(string $uri, string $method)
    {

        $uri = parse_url($uri, PHP_URL_PATH);
        $uri = str_replace('/UserManagementInPurePhp/Backend', '', $uri);
        $uri = rtrim($uri, '/');


        foreach ($this->routes as $route) {

            if ($route['method'] !== $method) {
                continue;
            }

            // Convert {id} to regex
            $pattern = preg_replace('#\{[a-zA-Z_]+\}#', '([0-9]+)', $route['uri']);
            $pattern = "#^" . $pattern . "$#";

            if (preg_match($pattern, $uri, $matches)) {

                array_shift($matches); // remove full match

                [$controllerName, $action] = explode('@', $route['action']);

                $controller = new $controllerName();

                $reflection = new ReflectionMethod($controller, $action);
                // print_r($reflection);

                $params = $reflection->getParameters();
                // print_r($params);

                $body = json_decode(file_get_contents("php://input"), true) ?? [];

                $arguments = [];

                foreach ($params as $param) {

                    $type = $param->getType();

                    if ($type instanceof ReflectionNamedType && !$type->isBuiltin()) {

                        $dtoClass = $type->getName();
                        $dto = $this->mapArrayToDto($body, $dtoClass);

                        $arguments[] = $dto;

                    } else {

                        // take value from URL
                        $arguments[] = array_shift($matches);
                    }
                }

                return $controller->$action(...$arguments);
            }
        }

        http_response_code(404);
        echo json_encode([
            "status" => "error",
            "message" => "Route not found",
            "data" => null
        ]);
    }


    private function mapArrayToDto(array $data, string $dtoClass)
    {
        $dto = new $dtoClass();

        foreach ($data as $key => $value) {

            $method = 'set' . ucfirst($key);

            if (method_exists($dto, $method)) {
                $dto->$method($value);
            }
        }

        return $dto;
    }

}




?>