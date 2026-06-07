<?php
$result = execQuery("DELETE FROM especificacion WHERE id=?", [$_POST["id"]]);

echo json_encode(["exito" => true, "mensaje" => "Exito"]);
