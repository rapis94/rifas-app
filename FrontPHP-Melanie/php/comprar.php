<?php
session_start();
require __DIR__ . '/common.php';
$config = require __DIR__ . '/../config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonReply(['mensaje' => 'Método no permitido'], 405);
$input = json_decode(file_get_contents('php://input'), true);
$numbers = $input['numeros'] ?? [];
$details = $input['datos'] ?? [];
if (!is_array($numbers) || !$numbers || !is_array($details) || !trim($details['Nombre'] ?? '') || !trim($details['tel1'] ?? '')) jsonReply(['mensaje' => 'Completá los datos y elegí al menos un número.'], 400);
foreach ($numbers as $number) if (!is_int($number) || $number < 0) jsonReply(['mensaje' => 'Número inválido.'], 400);
if (count($numbers) !== count(array_unique($numbers))) jsonReply(['mensaje' => 'Hay números repetidos.'], 400);
try {
    $result = apiPost(rtrim($config['api'], '/') . '/public/data/comprar-numero', ['idRifa' => $config['rifa_id'], 'numeros' => $numbers, 'vendedor' => $_SESSION['vendedor'] ?? null, 'datos' => $details]);
    if (empty($result['idVenta'])) throw new RuntimeException($result['mensaje'] ?? 'No se pudo registrar la venta.');
    $_SESSION['ventas_melanie'][(string)$result['idVenta']] = true;
    jsonReply(['idVenta' => $result['idVenta']]);
} catch (Throwable $e) { logRifapp('compra_error', ['tipo' => get_class($e)]); jsonReply(['mensaje' => $e->getMessage()], 400); }
