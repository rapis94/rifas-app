<?php
try {
    if (!isset($_POST["idPremio"])) {
        echo json_encode(["exito" => false, "mensaje" => "Falta el premio"]);
        exit;
    }
    if (!isset($_POST["id"])) {
        echo json_encode(["exito" => false, "mensaje" => "Falta el id de rifa"]);
        exit;
    }


    $result = execQuery(
        "UPDATE  rifapp SET Nombre=?, fecha_sorteo=?, numeros=?, precio=?, idPremio=?, descr=? WHERE id=?",
        [
            $_POST["Nombre"],
            $_POST["fecha_sorteo"],
            $_POST["numeros"],
            $_POST["precio"],
            $_POST["idPremio"],
            $_POST["descr"] ?? "",
            $_POST["id"] ?? "",
        ]
    );

    echo json_encode(["exito"=>true, "mensaje"=>"Rifa ingresada con éxito"]);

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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al actualizar la rifa"]);
}
