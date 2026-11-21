<?php
require __DIR__ . '/common.php';
$config = require __DIR__ . '/../config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST')
    jsonReply(['mensaje' => 'Método no permitido'], 405);
$input = json_decode(file_get_contents('php://input'), true) ?: [];
if (($input['type'] ?? $input['topic'] ?? '') !== 'payment')
    jsonReply(['ok' => true]);
$id = (string) ($input['data']['id'] ?? '');
$queryId = (string) ($_GET['data_id'] ?? $_GET['data.id'] ?? '');
$parts = [];
foreach (explode(',', $_SERVER['HTTP_X_SIGNATURE'] ?? '') as $part) {
    $pair = explode('=', trim($part), 2);
    if (count($pair) === 2)
        $parts[$pair[0]] = $pair[1];
}
$requestId = $_SERVER['HTTP_X_REQUEST_ID'] ?? '';
if (!$config['mp_access_token'] || !$config['mp_webhook_secret'] || !$queryId || !ctype_digit($id) || $queryId !== $id || empty($parts['ts']) || empty($parts['v1']) || !$requestId)
    { logRifapp('webhook_datos_invalidos', ['token_configurado' => (bool)$config['mp_access_token'], 'clave_configurada' => (bool)$config['mp_webhook_secret'], 'id_query' => (bool)$queryId, 'id_valido' => ctype_digit($id), 'id_coincide' => $queryId === $id, 'timestamp' => !empty($parts['ts']), 'firma' => !empty($parts['v1']), 'request_id' => (bool)$requestId]); jsonReply(['mensaje' => 'Notificación inválida'], 401); }
$manifest = "id:$queryId;request-id:$requestId;ts:{$parts['ts']};";
if (!hash_equals(hash_hmac('sha256', $manifest, $config['mp_webhook_secret']), $parts['v1']))
    { logRifapp('webhook_firma_invalida'); jsonReply(['mensaje' => 'Firma inválida'], 401); }
$ch = curl_init('https://api.mercadopago.com/v1/payments/' . rawurlencode($id));
curl_setopt_array($ch, [CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $config['mp_access_token']], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20]);
$raw = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_errno($ch);
curl_close($ch);
$payment = json_decode($raw ?: '', true);
if ($code !== 200 || !is_array($payment) || empty($payment['status'])) {
    logRifapp('webhook_consulta_pago_fallida', ['http' => $code, 'curl_errno' => $curlError]);
    jsonReply(['mensaje' => 'No se pudo consultar el pago'], 502);
}
if ($payment['status'] === 'approved') {
    try {
        apiPost(rtrim($config['api'], '/') . '/public/data/confirmar-pago', $payment, true);
    } catch (Throwable $e) {
        logRifapp('webhook_confirmacion_rifapp_fallida', ['tipo' => get_class($e)]);
        jsonReply(['mensaje' => 'No se pudo confirmar el pago'], 502);
    }
}
jsonReply(['ok' => true]);

