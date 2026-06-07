<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, auth");
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
require_once './core/jwt/JWT.php';
require_once './core//jwt/Key.php';
define("RUTA_BASE", dirname(realpath(__FILE__)) . "/");
define("RUTA_NAVEGADOR", "/");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_POST = json_decode(file_get_contents("php://input"), true) ?? $_POST;
}
$params = $_GET;

function generarJWT($datos, $clave, $expSegundos = 3600)
{
    $payload = [
        'iat' => time(),
        'exp' => time() + 60 * 60 * 60 * 24,
        'datos' => $datos
    ];

    return \Firebase\JWT\JWT::encode($payload, $clave, 'HS256');
}

function verificarJWT($token, $clave)
{
    try {
        $decoded = \Firebase\JWT\JWT::decode($token, new \Firebase\JWT\Key($clave, 'HS256'));
        return $decoded->datos;
    } catch (Exception $e) {
        return false;
    }
}
class NAVEGADOR
{
    public array $headers = [];
    private $vista;
    public $variables = [];
    function __construct($headers)
    {
        $this->headers = $headers;
    }

    function navegar($uri)
    {
        global $usuario;
        $token = "";

        if (strpos($uri, "login") === false && strpos($uri, "polling") === false && strpos($uri, "public") === false && strpos($uri, "fotos") === false) {
            try {
                if (!isset($this->headers["auth"])) {
                    http_response_code(401);
                    echo json_encode(["codigo" => 401, "mensaje" => "Acceso no autorizado 1"]);
                    exit();
                }
                $token = $this->headers["auth"];
                if (!$user = verificarJWT($token, secret)) {
                    http_response_code(401);
                    echo json_encode(["codigo" => 401, "mensaje" => "Acceso no autorizado 2"]);
                    exit();
                }
            } catch (Exception $e) {
                http_response_code(401);
                echo json_encode(["codigo" => 401, "mensaje" => "Acceso no autorizado 3"]);
            }


            $usuario = $user;
        }

        $ruta = "routes/" . $uri . ".php";

        if (file_exists($ruta)) {
            include $ruta;
        } else {
            http_response_code(404);
            echo json_encode([
                "status" => "error",
                "message" => "Ruta no encontrada"
            ]);
        }
    }

    function descomponerLink($uri)
    {
        return explode("/", $uri);
    }
}

function normalizeString(string $str): string
{
    $str = mb_convert_encoding($str, 'UTF-8', 'UTF-8');

    $str = mb_strtolower($str, 'UTF-8');

    $str = strip_tags($str);

    $replacements = [
        'á' => 'a',
        'à' => 'a',
        'ä' => 'a',
        'â' => 'a',
        'é' => 'e',
        'è' => 'e',
        'ë' => 'e',
        'ê' => 'e',
        'í' => 'i',
        'ì' => 'i',
        'ï' => 'i',
        'î' => 'i',
        'ó' => 'o',
        'ò' => 'o',
        'ö' => 'o',
        'ô' => 'o',
        'ú' => 'u',
        'ù' => 'u',
        'ü' => 'u',
        'û' => 'u',
        'ñ' => 'n',
        'ç' => 'c'
    ];
    $str = strtr($str, $replacements);

    $str = preg_replace('/[^a-z0-9\s]/u', '', $str);
    $str = preg_replace('/\s+/', ' ', $str);
    return trim($str);
}
