<?php
$id = $_POST["id"] ?? false;

$query = "SELECT rifapp.*, premio.Nombre AS premioName, premio.descr AS premioDescr, fotos FROM rifapp LEFT JOIN premio ON idPremio = premio.id WHERE  rifapp.estado != 'eliminada' and rifapp.id=?";
$params = [$id];


$rifas = execQuery($query, $params);

echo json_encode($rifas);