<?php
$id = isset($_POST["idDepto"]) ? $_POST["idDepto"] : 0;
$query = "SELECT localidad.*, d.Nombre Departamento FROM localidad INNER JOIN departamento d ON idDepto = d.id";
$params = [];
if ($id > 0) {
    $query .= " WHERE idDepto = ?";
    $params = [$id];
}
$locs = execQuery($query, $params);
echo json_encode($locs);
