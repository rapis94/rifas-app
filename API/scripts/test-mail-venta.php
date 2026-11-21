<?php
// Ejecutar exclusivamente desde la línea de comandos: php scripts/test-mail-venta.php ID_VENTA
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
if ($argc !== 2 || !ctype_digit($argv[1]) || (int) $argv[1] < 1) {
    fwrite(STDERR, "Uso: php scripts/test-mail-venta.php ID_VENTA\n");
    exit(1);
}
require __DIR__ . '/../vendor/autoload.php';
require __DIR__ . '/../core/config.php';
require __DIR__ . '/../core/backbone.php';
require __DIR__ . '/../core/mail_sender.php';
require __DIR__ . '/../core/venta_mail_template.php';
try {
    $idVenta = (int) $argv[1];
    $ventas = execQuery('SELECT Nombre, Telefono FROM venta WHERE id = ?', [$idVenta]);
    if (!$ventas) throw new RuntimeException('No existe esa venta.');
    $rows = execQuery('SELECT idRifa, numero FROM numero WHERE idVenta = ? ORDER BY numero', [$idVenta]);
    if (!$rows) throw new RuntimeException('La venta no tiene números asociados.');
    $rifas = array_unique(array_map(static fn($row) => (int) $row->idRifa, $rows));
    if (count($rifas) !== 1) throw new RuntimeException('La venta tiene números de distintas rifas; no se enviará el correo.');
    $venta = ['Nombre' => $ventas[0]->Nombre, 'tel1' => $ventas[0]->Telefono];
    $numeros = array_map(static fn($row) => $row->numero, $rows);
    $html = plantillaVenta($venta, $numeros, $idVenta, reset($rifas));
    $result = enviarMail('alejandro@vanillasoftworks.com', '[PRUEBA] Nueva venta - Rifapp', $html);
    if (empty($result['success'])) throw new RuntimeException('Falló el envío SMTP: ' . ($result['error'] ?? 'error desconocido'));
    echo "Correo de prueba enviado a alejandro@vanillasoftworks.com para la venta #$idVenta.\n";
} catch (Throwable $e) {
    fwrite(STDERR, "Error: " . $e->getMessage() . "\n");
    exit(1);
}