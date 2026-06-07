<?php
$id = $_POST["id"] ?? 0;
if ($id === 0) {
    echo json_encode(["mensaje" => "Falta el id"]);
    exit;
}
$result =  execQuery("SELECT * FROM usuario WHERE id=? ", [$id]);

if ($result) {
    $usuario = $result[0];
    $baseDir = realpath(__DIR__ . "/../../../fotos/profiles");
    $name = $usuario->profPic;
    $usuario->fotos = [];
    if ($name != "") {
        $fullpath = $baseDir . "/" . $name;
        if (!file_exists($fullpath)) {
            $usuario->fotos[] = ["name" => $name, "missing" => true];
            echo json_encode($usuario);
            exit();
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

        $usuario->fotos[] = [
            "base64" => "data:image/webp;base64," . base64_encode($bin),
            "height" => $height,
            "width" => $width,
            "name" => $name,
            "size" => $size,
            "type" => "image/webp"
        ];
    }
    echo json_encode($result[0]);
    exit;
}


echo json_encode(["mensaje" => "No existe el id"]);
