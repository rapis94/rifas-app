<?php
$estado = (int) $_POST["estado"] ?? 1;
$tipoUsuario = (int) $_POST["tipoUsuario"] ?? -1;

$query = "SELECT * FROM usuario WHERE 1=1";
if ($estado > 0) {
    $query .= " and activo=?";
    $params[] = $estado;
}
if ($tipoUsuario > 0) {
    $query .= " and tipoUsuario=?";
    $params[] = $tipoUsuario;
}

$result = execQuery($query, $params);

echo json_encode($result);
