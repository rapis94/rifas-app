<?php
try {
    $data = $_POST;
    if (!isset($data["id"])) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta id de premio"]);
        exit;
    }

    $result = execQuery(
        "UPDATE premio SET Nombre=?, descr=? WHERE id=?",
        [$data["Nombre"], $data["descr"], $data["id"]]
    );

   
    $baseDir = realpath(__DIR__ . "/../../../fotos/premios");
    if (!is_dir($baseDir)) {
        mkdir($baseDir, 0775, true);
    }
    $fotosToInsert = [];
    if (!empty($data["fotos"])) {
        foreach ($data["fotos"] as $foto) {


            if (empty($foto["base64"])) continue;

            $dataUrl = $foto["base64"];

            if (!preg_match('#^data:image/webp;base64,#', $dataUrl)) {
                $fotosToInsert[] = $foto["name"];
                continue;
            }

            $b64 = preg_replace('#^data:image/webp;base64,#', '', $dataUrl);
            $b64 = str_replace(' ', '+', $b64);
            $bin = base64_decode($b64, true);

            if ($bin === false) {
                continue;
            }

            $originalName = "foto_" . uniqid();
            $safeBase = pathinfo($originalName, PATHINFO_FILENAME);
            $safeBase = preg_replace('/[^a-zA-Z0-9_\-]/', '_', $safeBase);

            $filename = $safeBase . ".webp";
            $fullpath = $baseDir . "/" . $filename;

            if (file_exists($fullpath)) {
                $filename = $safeBase . "_" . uniqid() . ".webp";
                $fullpath = $baseDir . "/" . $filename;
            }

            file_put_contents($fullpath, $bin);

            $fotosToInsert[] = $filename;
        }
    }
    $fotosJson = json_encode($fotosToInsert);
    execQuery("UPDATE premio SET fotos = ? WHERE id = ?", [$fotosJson, $data["id"]]);

    if (!empty($data["removedFotos"])) {
        foreach ($data["removedFotos"] as $foto) {
            $fullpath = $baseDir . "/" . $foto["name"];
            unlink($fullpath);
        }
    }
    echo json_encode(["exito" => true, "mensaje" => "premio actualizado con éxito"]);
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
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al ingresar la propiedad"]);
}
