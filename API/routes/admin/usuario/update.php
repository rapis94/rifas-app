<?php
try {
    $data = $_POST;

    $id = isset($data["id"]) ? (int)$data["id"] : 0;
    if ($id < 1) {
        http_response_code(400);
        echo json_encode(["exito" => false, "codigo" => 400, "mensaje" => "id inválido"]);
        exit();
    }
   
    $original = execQuery("SELECT * FROM usuario WHERE id=?", [$id])[0];

    $nombre = isset($data["Nombre"]) ? trim($data["Nombre"]) : "";
    if ($nombre === "") {
        http_response_code(400);
        echo json_encode(["exito" => false, "codigo" => 400, "mensaje" => "Nombre requerido"]);
        exit();
    }

    $params = [$nombre, $data["fullNombre"], $data["email"], $data["telefono"], $data["tipoUsuario"]];

    $query = "UPDATE usuario
         SET Nombre = ?, fullNombre=?, email=?, telefono=?, tipoUsuario=?";
    $baseDir = realpath(__DIR__ . "/../../../fotos/profiles");
    $samePic = true;

    if (isset($data["newPassword"]) && $data["newPassword"] != "") {
        $query .= ", password=?";
        $pass = hash_password($data["newPassword"]);
        $params[] = $pass;
    }

    if (isset($data["fotos"]))
        if ($data["fotos"][0]["name"] != $original->profPic) {
            $samePic = false;
            $img = processBase64Imgs($data["fotos"][0], $baseDir, "profile_");
            $params[] = $img;
            $query .=  ", profPic=?";
        }

    $params[] = $id;
    $result = execQuery(
        $query .
            " WHERE id = ?",
        $params,
    );
    if ($result) {
        if (!$samePic && file_exists($baseDir . "/" . $original->profPic))
            unlink($baseDir . "/" . $original->profPic);
        echo json_encode(["exito" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "No se pudo actualizar el usuario"]);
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
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al actualizar el usuario"]);
}
