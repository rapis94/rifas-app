<?php
try {
    $data = $_POST;
    if ($data["id"] < 1) {
        http_response_code(400);
        echo json_encode(["exito" => false]);
        exit();
    }
    $result = execQuery("UPDATE especificacion SET Nombre=?, orden=?, tipoValor=?, unidad=?, icon=? WHERE id=?", [$data["Nombre"], $data["orden"], $data["tipoValor"], $data["unidad"], $data["icon"], $data["id"]]);

    echo json_encode(["exito" => true]);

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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al ingresar la propiedad"]);
}
