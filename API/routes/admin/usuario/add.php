<?php
try {
    $data = $_POST;
    $defPass = hash_password($_POST["newPassword"]) ?? hash_password("12345678");
    $result = execQuery("INSERT INTO usuario 
    (Nombre, fullNombre, telefono, email, password, tipoUsuario, activo, profPic) 
    VALUES 
    (?, ?, ?, ?, '$defPass', ?, 1, '')", [$data["Nombre"], $data["fullNombre"], $data["telefono"], $data["email"], $data["tipoUsuario"]]);


    if ($result) {
        $img = "";
        $baseDir = realpath(__DIR__ . "/../../../fotos/profiles");
        if (!empty($data["fotos"])) {
            $img = processBase64Imgs($data["fotos"][0], $baseDir, "profile_");
        }
        execQuery("UPDATE usuario SET profPic = ? WHERE id=?", [$img, $result]);

        echo json_encode(["exito" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["exito" => false]);
    }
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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al ingresar el usuario"]);
}
