<?php
try {
    if (!isset($_POST["id"])) {
        echo json_encode(["exito" => false, "mensaje" => "Falta el id de rifa"]);
        exit;
    }


    $result = execQuery(
        "UPDATE  rifapp SET estado='eliminada' WHERE id=?",
        [
            $_POST["id"] ?? "",
        ]
    );

    echo json_encode(["exito" => true, "mensaje" => "Rifa eliminada con éxito"]);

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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al eliminar la rifa"]);
}
