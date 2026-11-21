<?php
try {
    $search = $_POST["search"] ?? false;
    $rifa = $_POST["rifa"] ?? false;
    $query = "SELECT * FROM vendedor WHERE 1";
    $params = [];

    if ($rifa) {

        $query = "SELECT vendedor.*, COUNT(n.id) as Ventas FROM vendedor LEFT JOIN venta v ON v.idVendedor = vendedor.id LEFT JOIN numero n ON idVenta = v.id WHERE n.idRifa = ? and v.estado != 'cancelado' ";

        $params[] = $rifa;
    }
    if ($search) {
        $query .= " AND (vendedor.Nombre LIKE ? OR vendedor.telefono LIKE ? OR link_name LIKE ?)";
        $params[] = "%$search%";
        $params[] = "%$search%";
        $params[] = "%$search%";
    }


    $query .= $rifa ? " GROUP By vendedor.id" : "";
    $result = execQuery(
        $query,
        $params
    );
    echo json_encode($result ?? []);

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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al consultar vendedores"]);
}
