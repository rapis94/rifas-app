<?php
try {
    $idArt = $_POST["idArt"];
    $estado = $_POST["estado"];
    $idSucursal = $_GET["idSucursal"];

    $result = execQuery("UPDATE articulo SET estado=? WHERE id=? AND idSucursal=?", [$estado, $idArt, $idSucursal]);

    echo json_encode(["codigo"=>200, "mensaje"=>"Estado de artículo cambiado con éxito"]);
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
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al cambiar el estado del articulo"]);
}
