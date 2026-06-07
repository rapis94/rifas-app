<?php
try {

    $idSucursal = $_GET["idSucursal"] ?? false;
    $desde = $_POST["desde"] ?? false;
    $hasta = $_POST["hasta"] ?? false;
    $cliente = $_POST["cliente"] ?? false;
    $vendedor = $_POST["vendedor"] ?? false;
    $soloPendientes = $_POST["soloPendientes"] ?? false;
    if (!$idSucursal) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }

    $query = "SELECT v.*, c.Nombre, c.telefono, u.Nombre nombreVendedor FROM venta v LEFT JOIN cliente c ON c.id = idCliente LEFT JOIN usuario u ON idVendedor = u.id WHERE v.idSucursal = ?";
    $params = [$idSucursal];
    if($soloPendientes){
        $query .= " and idCaja is null";
    }
    if (!$desde && !$hasta) {
        $date = date("Y-m-d");
        $query .= " and fecha BETWEEN '$date 00:00:00' AND '$date 23:59:59'";
    }

    if ($desde) {
        $query .= " and fecha >= ?";
        $params[] = $desde . ' 00:00:00';
       
    }

    if ($hasta) {
        $query .= " and fecha <= ?";
        $params[] = $hasta . ' 00:00:00';
    }

    if ($cliente) {
        $query .= " and idCliente = ?";
        $params[] = $cliente["id"];
    }
    if ($vendedor) {
        $query .= " and idVendedor = ?";
        $params[] = $vendedor["id"];
    }
    $result = execQuery($query, $params);


    if ($result) {
        echo json_encode(["exito" => true, "ventas" => $result]);
    } else {
        echo json_encode(["exito" => true, "ventas" => []]);
    }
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
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al leer las ventas"]);
}
