<?php
try {
    $idVenta = $_POST["idVenta"] ?? false;
    $idSucursal = $_GET["idSucursal"] ?? false;
    $motivo = $_POST["motivo"] ?? "";

    if (!$idSucursal) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }
    if (!$idVenta) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Faltan datos de movimiento"]);
        exit;
    }
    $ventaData = execQuery("SELECT * FROM venta WHERE id=?", [$idVenta])[0];
    $result = execQuery("UPDATE venta SET cancelada=?, obs=? WHERE id=? AND idSucursal=?", [$user->id, "Motivo: ".$motivo, $idVenta, $idSucursal]);
    $update = execQuery("UPDATE caja SET saldo=saldo-? WHERE id=?", [$ventaData->total, $ventaData->idCaja]);
    echo json_encode(["codigo" => 200, "mensaje" => "Venta cancelada con éxito"]);
} catch (Error $e) {
    http_response_code(500);
    $logFile = 'errores';

    $error = "[" . date('Y-m-d H:i:s') . "] " . PHP_EOL;
    $error .= "Mensaje: " . $e->getMessage() . PHP_EOL;
    $error .= "Archivo: " . $e->getFile() . PHP_EOL;
    $error .= "Línea: " . $e->getLine() . PHP_EOL;
    $error .= "Trace: " . $e->getTraceAsString() . PHP_EOL;
    $error .= str_repeat("-", 80) . PHP_EOL;

    file_put_contents($logFile, $error, FILE_APPEND);
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al cancelar el movimiento"]);
}
