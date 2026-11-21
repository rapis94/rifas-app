<?php
session_start();
require __DIR__ . '/common.php';
$config = require __DIR__ . '/../config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonReply(['mensaje' => 'Método no permitido'], 405);
$input = json_decode(file_get_contents('php://input'), true);
$id = (string) ($input['idVenta'] ?? '');
if (!ctype_digit($id) || empty($_SESSION['ventas_melanie'][$id])) { logRifapp('pago_sesion_invalida'); jsonReply(['mensaje' => 'Venta no encontrada en esta sesión.'], 403); }
$site = rtrim($config['site_url'], '/');
if (!$config['mp_access_token'] || (!$config['mp_webhook_secret'] && !($config['mp_test_mode'] && str_starts_with($config['mp_access_token'], 'TEST-'))) || !filter_var($site, FILTER_VALIDATE_URL) || parse_url($site, PHP_URL_SCHEME) !== 'https') { logRifapp('pago_configuracion_incompleta', ['token' => (bool)$config['mp_access_token'], 'webhook' => (bool)$config['mp_webhook_secret'], 'modo_prueba' => (bool)$config['mp_test_mode'], 'url_https' => parse_url($site, PHP_URL_SCHEME) === 'https']); jsonReply(['mensaje' => 'El pago online aún no está configurado.'], 503); }
try {
    $venta = apiPost(rtrim($config['api'], '/') . '/public/data/get-rifas-venta', ['idVenta' => (int)$id]);
    $count = (int) ($venta['cant'] ?? 0);
    if ($count < 1) throw new RuntimeException('No se encontraron números para esta venta.');
    $body = ['items' => [['title' => "Rifa solidaria Melanie - $count número(s)", 'quantity' => 1, 'unit_price' => $count * (float)$config['precio'], 'currency_id' => 'UYU']], 'external_reference' => $id, 'back_urls' => ['success' => "$site/?pago=success", 'failure' => "$site/?pago=failure", 'pending' => "$site/?pago=pending"], 'auto_return' => 'approved', 'notification_url' => "$site/php/confirmar.php"];
    if (!$config['mp_webhook_secret']) unset($body['notification_url']);
    $ch = curl_init('https://api.mercadopago.com/checkout/preferences');
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode($body), CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer ' . $config['mp_access_token']], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20]);
    $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); $curlError = curl_errno($ch); curl_close($ch);
    $response = json_decode($raw ?: '', true);
    if ($code < 200 || $code >= 300 || empty($response['init_point'])) { logRifapp('preferencia_fallida', ['http' => $code, 'curl_errno' => $curlError, 'error_codigo' => $response['error'] ?? null]); throw new RuntimeException('No se pudo generar el enlace de pago. Podés reintentarlo.'); }
    $link = $config['mp_test_mode'] ? ($response['sandbox_init_point'] ?? null) : $response['init_point'];
    if (!$link) throw new RuntimeException('Mercado Pago no devolvió un enlace de prueba.');
    jsonReply(['init_point' => $link]);
} catch (Throwable $e) { logRifapp('pago_error', ['tipo' => get_class($e)]); jsonReply(['mensaje' => $e->getMessage()], 502); }
