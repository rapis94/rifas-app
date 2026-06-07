<?php
try {

    $idSucursal = $_GET["idSucursal"] ?? false;
    $fecha = date("Y-m-d H:i:s");
    $data = $_POST;
    $idCliente = $data["cliente"]["id"] ?? null;
    if (!$idSucursal) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }


    $result = execQuery(
        "INSERT INTO venta (fecha, serie, nroFactura, total, idMetodoPago, idCliente, idVendedor, idSucursal, obs) VALUES ('$fecha',?,?,?,?,?,$user->id,?,?)",
        [$data["serie"], $data["nroFactura"], $data["total"], $data["idMetodoPago"], $idCliente, $idSucursal, $data["obs"]]
    );
    $queryArts = "INSERT INTO item_venta (idArticulo, idVenta, cantidad, precioVenta, obs) VALUES ";
    $params = [];
    foreach ($data["articulos"] as $key => $art) {
        if ($key > 0) {
            $queryArts .= ", ";
        }
        $queryArts .= "(?, ?, ?, ?, ?)";
        $params[] = $art["id"];
        $params[] = $result;
        $params[] = $art["cantidad"];
        $params[] = $art["precioVenta"];
        $params[] = $art["obs"] ?? "";
    }
    //Descuento de stock como trigger en BD
    $insertArts = execQuery($queryArts, $params);


    echo json_encode(["exito"=>true]);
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
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al guardar la venta"]);
}
