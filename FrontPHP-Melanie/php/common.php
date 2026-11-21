<?php
// Registrar en una carpeta protegida del proyecto; PHP usa el log del servidor si no puede escribir.
ini_set('log_errors', '1');
ini_set('display_errors', '0');
$logDir = __DIR__ . '/../logs';
if (is_dir($logDir) && is_writable($logDir)) {
    ini_set('error_log', $logDir . '/rifapp-melanie-errors.log');
} else {
    error_log('[Rifapp] No se puede escribir en el directorio de logs del proyecto');
}
error_reporting(E_ALL);
function logRifapp(string $event, array $context = []): void {
    error_log('[Rifapp] ' . $event . ' ' . json_encode($context, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
}
function apiPost(string $url, array $body, bool $allowEmpty = false): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode($body), CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Accept: application/json'], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20]);
    $raw = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_errno($ch);
    curl_close($ch);
    $data = json_decode($raw ?: '', true);
    if ($allowEmpty && $raw !== false && $code >= 200 && $code < 300 && trim($raw) === '') return [];
    if ($raw === false || $code < 200 || $code >= 300 || !is_array($data)) {
        logRifapp('error_api', ['endpoint' => parse_url($url, PHP_URL_PATH), 'http' => $code, 'curl_errno' => $curlError, 'json_valido' => is_array($data)]);
        throw new RuntimeException($data['mensaje'] ?? 'No se pudo conectar con el servicio.');
    }
    return $data;
}
function jsonReply(array $body, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body);
    exit;
}

