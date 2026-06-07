<?php
try {
    $idSucursal = $_GET["idSucursal"] ?? false;
    $idVenta = $_POST["idVenta"] ?? false;

    if (!$idSucursal) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }

    if (!$idVenta) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta idVenta"]);
        exit;
    }

    $venta = execQuery("SELECT venta.*, caja.id as CajaId FROM venta, caja WHERE caja.idSucursal=? and venta.id=? and caja.cierre is null", [$idSucursal, $idVenta]);
    if (!$venta) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Incosistencia de datos"]);
        exit;
    }
    $venta = $venta[0];

    $update = execQuery("UPDATE venta set idCaja=? WHERE id=?", [$venta->CajaId, $idVenta]);
    $updateCaja = execQuery("UPDATE caja SET saldo=saldo+? WHERE id=?", [$venta->total, $venta->CajaId]);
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
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al cobrar la venta"]);
}
