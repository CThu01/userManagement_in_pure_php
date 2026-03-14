<?php

require_once __DIR__ . "/routes/Router.php";
require_once __DIR__ . "/exceptions/DataBaseConnectionException.php";
require_once __DIR__ . "/exceptions/IdNotFoundException.php";
require_once __DIR__ . "/authentication/AuthController.php";
require_once __DIR__ . "/controller/UserController.php";

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}


$router = new Router();

/* USER ROUTES */
$router->get('/api/user', 'UserController@getAllUserApi');
$router->get('/api/user/{id}', 'UserController@getByIdApi');
$router->post('/api/user', 'UserController@createUserApi');
$router->put('/api/user/{id}', 'UserController@updateUserApi');
$router->delete('/api/user/{id}', 'UserController@deleteUserApi');

/* ROLE ROUTES */
$router->get('/api/roles', 'RoleController@getAllRolesApi');
$router->post('/api/role', 'RoleController@createRoleApi');
$router->put('/api/role/{id}', 'RoleController@updateRoleApi');
$router->get('/api/role/{id}', 'RoleController@findByRoleIdApi');
$router->delete('/api/role/{id}', 'RoleController@deleteRoleApi');

/* FEATURE ROUTES */
$router->post('/api/feature', 'FeatureController@createFeatureApi');
$router->get('/api/features', 'FeatureController@getAllFeaturesApi');
$router->get('/api/feature/{id}', 'FeatureController@getFeatureByIdApi');
$router->put('/api/feature/{id}', 'FeatureController@updateFeatureApi');
$router->delete('/api/feature/{id}', 'FeatureController@deleteFeatureApi');

/* AUTH */
$router->post('/api/login', 'AuthController@login');
$router->post('/api/logout', 'AuthController@logout');




try {
    $router->dispatch($_SERVER['REQUEST_URI'], $_SERVER['REQUEST_METHOD']);
} catch (InvalidArgumentException $e) {
    ApiResponse::toJson(
        $e->getMessage(),
        "Validation Error",
        $e->getCode()
    );
} catch (IdNotFoundException $e) {
    ApiResponse::toJson(
        null,
        "ID not found: " . $e->getMessage(),
        404
    );
} catch (DatabaseConnectionException $e) {
    ApiResponse::toJson(
        null,
        "Database connection error: " . $e->getMessage(),
        500
    );
} catch (Exception $e) {
    ApiResponse::toJson(
        null,
        $e->getMessage(),
        500
    );
}
