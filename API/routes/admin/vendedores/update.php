<?php
try {
    $id = (int) $_POST["id"] ?? 0;
    if (!$id) {
        http_response_code(400);
        echo json_encode(["mensaje" => "Falta id de vendedor"]);
        exit();
    }

    $result = execQuery(
        "UPDATE vendedor SET Nombre=?, link_name=?, telefono=? WHERE id=?",
        [
            $_POST["Nombre"],
            $_POST["link_name"],
            $_POST["telefono"],
            $id,

        ]
    );

    echo json_encode(["exito"=>true, "mensaje"=>"Vendedor actualizado con éxito"]);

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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al actualizar el vendedor"]);
}
