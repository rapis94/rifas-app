<?php
$desde = $_POST["desde"] ?? false;
$hasta = $_POST["hasta"] ?? false;


$query = "SELECT rifapp.*, premio.Nombre AS premioName, premio.descr AS premioDescr, fotos FROM rifapp LEFT JOIN premio ON idPremio = premio.id WHERE  rifapp.estado != 'eliminada'";
$params = [];

if ($desde) {
    $query .= " AND fecha_sorteo >= ?";
    $params[] = $desde;
}

if ($hasta) {
    $query .= " AND fecha_sorteo <= ?";
    $params[] = $hasta;
}



$rifas = execQuery($query, $params);

echo json_encode($rifas);