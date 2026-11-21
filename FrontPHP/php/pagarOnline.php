<?php
include_once "RestoData.php";
error_reporting(E_ALL);
$accessToken = "APP_USR-1881962476287-082918-442fc7b9a0a1e8c0e6c543630b180e50-264722550"; // regenerado

$input = json_decode(file_get_contents("php://input"), true);
$idVenta = $input["idVenta"] ?? null;

if (!$idVenta) {
    http_response_code(400);
    echo json_encode(["mensaje" => "Falta idVenta"]);
    exit();
}

$getRifasVenta = request("/public/data/get-rifas-venta", ["idVenta" => $idVenta]);
$getRifasVenta = $getRifasVenta->cant;
$body = [
    "items" => [
        [
            "title" => "Rifa - $getRifasVenta número(s)",
            "quantity" => 1,
            "unit_price" => (int) ($getRifasVenta * 100),
            "currency_id" => "UYU"
        ]
    ],
    "external_reference" => (string) $idVenta,
    "back_urls" => [
        "success" => "https://ligatotal.mew.uy/gracias",
        "failure" => "https://ligatotal.mew.uy/error",
        "pending" => "https://ligatotal.mew.uy"
    ],
    "auto_return" => "approved",
    "notification_url" => "https://ligatotal.mew.uy/php/confirmar.php"
];

$ch = curl_init("https://api.mercadopago.com/checkout/preferences");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "Authorization: Bearer $accessToken"
    ],
    CURLOPT_POSTFIELDS => json_encode($body)
]);
$raw = curl_exec($ch);
if ($raw === false) {
    http_response_code(500);
    echo json_encode(["mensaje" => "Error de conexión con MercadoPago: " . curl_error($ch)]);
    exit();
}
$response = json_decode($raw, true);

if (!isset($response["init_point"])) {
    http_response_code(500);
    echo json_encode(["mensaje" => $response["message"] ?? "Error al crear preferencia"]);
    exit();
}

echo json_encode(["init_point" => $response["init_point"]]);