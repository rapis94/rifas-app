<?php
try {

    if (!isset($_GET["idSucursal"])) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }

    
    $data = $_POST;

    $query = "INSERT INTO unidad (Nombre, simbolo, idSucursal) VALUES (?, ?, ?)";
    $params = [$data["Nombre"], $data["simbolo"] ?? "", $_GET["idSucursal"]];

    $result = execQuery($query, $params);

    if(!$result){
        throw new Error("No se pudo insertar la unidad");
        exit;
    }
    echo json_encode(["exito"=>true, "mensaje"=>"Unidad ingresada con éxito"]);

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

    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al agregar propiedad"]);
}
