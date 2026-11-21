<?php
try {

    $query = "SELECT *
    FROM premio 
    WHERE 1=1";

    $params = [];


    if (!isset($_POST["eliminados"]) || !$_POST["eliminados"]) {
        $query .= " and estado != 'eliminado'";
    }
    if (!isset($_POST["inactivos"]) || !$_POST["inactivos"]) {
        $query .= " and estado != 'inactivo'";
    }

    if (!isset($_POST["activos"]) || !$_POST["activos"]) {
        $query .= " and estado != 'activo'";
    }

    $premios = execQuery($query, $params);
    if (!$premios) {
        $premios = [];
    }
    echo json_encode(["exito" => true, "premios" => $premios]);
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

    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al cargar premios"]);
}
