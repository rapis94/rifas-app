<?php
    $search = $_POST["search"] ?? false;

$query = "SELECT * FROM usuario";
$params = [$idSucursal];

if ($search) {
    $query .= " and (fullNombre LIKE ? or Nombre LIKE ? or telefono LIKE ?)";
    $params[] = "%$search%";
    $params[] = "%$search%";
    $params[] = "%$search%";
}



$result = execQuery($query . " ORDER BY Nombre", $params);

echo json_encode($result ? $result : []);
