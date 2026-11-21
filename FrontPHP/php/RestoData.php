<?php
ini_set("display_errors", "1");
error_reporting(E_ALL);
date_default_timezone_set("America/Argentina/Buenos_Aires");

define("SERVER_API", "https://api-rifapp.mew.uy");

define("DOMAIN", "https://ligatotal.mew.uy");
define("ANUNCIANTE", "Liga Total Femenina");
define("DESCRIPCION", "Liga Total Femenina");
define("FOTO_PROFILE", "liga-total.jpg");
function request($url, $body = [], $debug = false, $associative = false)
{
    $payload = json_encode($body, JSON_UNESCAPED_UNICODE);

    $ch = curl_init(SERVER_API . $url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => [
            "Content-Type: application/json; charset=utf-8",
            "Accept: application/json",
            "Content-Length: " . strlen($payload),
        ],
        CURLOPT_TIMEOUT => 15,
    ]);

    $response = curl_exec($ch);
    if ($response === false) {
        http_response_code(502);
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode([
            "error" => "curl_error",
            "detail" => curl_error($ch),
        ]);
        exit;
    }


    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($debug) {
        var_dump($response);

    }
    return json_decode($response, $associative);
}

function parseText($text = '')
{
    $text = htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $text = preg_replace('/\*\*(.*?)\*\*/s', '<b>$1</b>', $text);
    $text = preg_replace('/_(.*?)_/s', '<i>$1</i>', $text);

    return nl2br($text);
}

$response = request("/public/cargarDatos");

$configs = $response;

foreach ($configs as $key => $value) {
    if (!defined($key)) {
        define($key, $value);
    }
}

function dvar($var)
{
    echo "<div class='w-full bg-white'>";
    var_dump($var);
    echo "</div>";
}
