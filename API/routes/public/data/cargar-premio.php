<?php
if (!isset($_POST["id"])) {
    http_response_code(401);

    echo json_encode(["codigo" => 401, "mensaje" => "Falta id de articulo"]);
    exit;
}

$result = execQuery("SELECT * FROM premio WHERE id = ?", [ $_POST["id"]]);
if ($result) {
    $articulo = $result[0];
    $fotosProcesadas = [];
    $baseDir = realpath(__DIR__ . "/../../../fotos/premios");

    $fotos = $articulo->fotos ? json_decode($articulo->fotos) : [];
    if (is_array($fotos)) {
        foreach ($fotos as $i=>$f) {
            $name = $f;
            $fullpath = $baseDir . "/" . $name;

            if (!file_exists($fullpath)) {
                $fotosProcesadas[] = ["name" => $name, "missing" => true];
                continue;
            }

            $bin = file_get_contents($fullpath);
            $size = filesize($fullpath);

            $width = null;
            $height = null;
            $info = @getimagesize($fullpath);
            if ($info) {
                $width = $info[0];
                $height = $info[1];
            }

            $fotosProcesadas[] = [
                "id" => $i,
                "base64" => "data:image/webp;base64," . base64_encode($bin),
                "height" => $height,
                "width"  => $width,
                "name"   => $name,
                "size"   => $size,
                "type"   => "image/webp"
            ];
        }
        $articulo->fotos = $fotosProcesadas;
    }
    echo json_encode(["exito" => true, "articulo" => $articulo]);
} else {
    http_response_code(404);

    echo json_encode(["codigo" => 404, "mensaje" => "Articulo no encontrado"]);
}
