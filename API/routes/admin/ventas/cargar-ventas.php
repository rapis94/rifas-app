
<?php
try {
    $desde = $_POST["desde"] ?? date("Y-m-d") . " 00:00:00";
    $hasta = $_POST["hasta"] ?? date("Y-m-d") . " 23:59:59";
    $vendedor = $_POST["vendedor"] ?? false;
    $cliente = $_POST["cliente"] ?? false;
    $estado = $_POST["estado"] ?? false;
    $rifa = $_POST["rifa"] ?? 0;

    $query = "SELECT venta.*,
            GROUP_CONCAT(numero.numero) AS numeros, rifa.Nombre as Rifa,
            numero.idRifa, vendedor.Nombre as Vendedor
          FROM venta
          LEFT JOIN numero ON numero.idVenta = venta.id
          LEFT JOIN rifapp AS rifa ON numero.idRifa = rifa.id
          LEFT JOIN vendedor ON vendedor.id = idVendedor
          WHERE DATE(venta.fecha) >= ? AND DATE(venta.fecha) <= ?";
    $params = [$desde, $hasta];
    if ($usuario->tipoUsuario != 1) {
        $query .= " AND rifa.idUsuario = ?";
        $params[] = $usuario->id;
    }
    if ($estado) {
        $query .= " AND venta.estado = ?";
        $params[] = $estado;
    }

    if ($vendedor) {
        $query .= " AND vendedor.Nombre LIKE ?";
        $params[] = "%$vendedor%";
    }
    if ($cliente) {
        $query .= " AND (venta.Nombre LIKE ? OR venta.Telefono LIKE ? OR venta.Telefono2 LIKE ?)";
        $params[] = "%$cliente%";
        $params[] = "%$cliente%";
        $params[] = "%$cliente%";
    }



    if ($rifa) {
        $query .= " AND numero.idRifa = ?";
        $params[] = $rifa;
    }

    $query .= " GROUP BY venta.id ORDER BY venta.fecha DESC";

    $ventas = execQuery($query, $params);

    echo json_encode($ventas ? $ventas : []);

} catch (Exception $e) {

    $conn->rollback();

    $logFile = 'errores';

    $error = "[" . date('Y-m-d H:i:s') . "] " . PHP_EOL;
    $error .= "Mensaje: " . $e->getMessage() . PHP_EOL;
    $error .= "Archivo: " . $e->getFile() . PHP_EOL;
    $error .= "Línea: " . $e->getLine() . PHP_EOL;
    $error .= "Trace: " . $e->getTraceAsString() . PHP_EOL;
    $error .= str_repeat("-", 80) . PHP_EOL;

    file_put_contents($logFile, $error, FILE_APPEND);

    http_response_code(500);
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al ingresar la rifa"]);
}