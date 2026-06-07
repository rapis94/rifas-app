<?php
$result = execQuery("UPDATE usuario SET activo=? WHERE id=?", [$_POST["state"], $_POST["id"]]);

if ($result) {
    echo json_encode(["mensaje" => "exito", "codigo" => 200]);
} else {
    http_response_code(500);
    echo json_encode(["mensaje" => "Error", "codigo" => 500]);
}
