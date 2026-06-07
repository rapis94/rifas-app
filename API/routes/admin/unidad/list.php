<?php
try {

    $query = "SELECT * FROM unidad WHERE 1=1";
    $params = [];
    if (isset($_GET["idSucursal"])) {
        $query .= " and idSucursal = ?";
        $params[] = $_GET["idSucursal"];
    } else {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }

    $unidades = execQuery($query, $params);



    echo json_encode(["exito" => true, "unidades" => $unidades]);
} catch (Error $e) {
    $logFile = 'errores';

    $error = "[" . date('Y-m-d H:i:s') . "] " . PHP_EOL;
    $error .= "Mensaje: " . $e->getMessage() . PHP_EOL;
    $error .= "Archivo: " . $e->getFile() . PHP_EOL;
    $error .= "Línea: " . $e->getLine() . PHP_EOL;
    $error .= "Trace: " . $e->getTraceAsString() . PHP_EOL;
    $error .= str_repeat("-", 80) . PHP_EOL;

    file_put_contents($logFile, $error, FILE_APPEND);
    http_response_code(500);

    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al cargar categorias"]);
}
