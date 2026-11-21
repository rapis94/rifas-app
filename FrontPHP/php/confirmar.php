<?php
// /php/confirmar.php
include_once "RestoData.php";

$input = json_decode(file_get_contents("php://input"), true);

http_response_code(200); // responder rápido a MP, siempre 200

if (($input["type"] ?? $input["topic"] ?? null) === "payment") {
    $paymentId = $input["data"]["id"] ?? $input["id"] ?? null;

    if (!$paymentId) {
        exit();
    }

    $accessToken = "APP_USR-1881962476287-082918-442fc7b9a0a1e8c0e6c543630b180e50-264722550"; 

    $ch = curl_init("https://api.mercadopago.com/v1/payments/$paymentId");
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ["Authorization: Bearer $accessToken"]
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);

    if ($curlError) {
        error_log("Error curl MP: $curlError");
        exit();
    }

    $pago = json_decode($response, true);

    if ($httpCode !== 200 || !isset($pago["status"])) {
        error_log("Respuesta MP inválida (HTTP $httpCode): $response");
        exit();
    }

    request("/public/data/confirmar-pago", $pago);
}