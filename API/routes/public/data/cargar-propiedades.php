<?php
$data = $_POST;

$limit  = isset($data["limit"]) ? (int)$data["limit"] : 20;
$page   = isset($data["page"])  ? (int)$data["page"]  : 0;
$offset = $page * $limit;

$search = isset($data["search"]) ? trim($data["search"]) : "";

$query = "
SELECT DISTINCT p.*, d.Nombre AS Departamento, l.Nombre AS Localidad, o.Nombre Operacion, idDepto
FROM propiedad p
JOIN localidad   l ON l.id = p.idLocalidad
JOIN departamento d ON d.id = l.idDepto
JOIN operacion o ON o.id = idOperacion
LEFT JOIN spec_prop sp ON idProp = p.id
LEFT JOIN especificacion e ON idSpec = e.id
";




$query .= " WHERE p.estado = 1";
$params = [];

if (isset($data["specs"]) && $data["specs"] != -1) {
    $specs = explode(";", $data["specs"]);

    foreach ($specs as $spec) {
        $specData = explode(",", $spec);
        $specProp = explode("-", $specData[0]);

        $idSpec = (int)$specProp[1];

        if ($specProp[0] == "boolean") {
            $query .= " AND EXISTS (
                SELECT 1 FROM spec_prop spx
                WHERE spx.idProp = p.id AND spx.idSpec = ?
            )";
            $params[] = $idSpec;
        } else {
            $valor = (int)$specData[1];
            $op = ($specProp[0] == "max") ? "<=" : ">=";

            $query .= " AND EXISTS (
                SELECT 1 FROM spec_prop spx
                WHERE spx.idProp = p.id AND spx.idSpec = ? AND spx.valor $op ?
            )";
            $params[] = $idSpec;
            $params[] = $valor;
        }
    }
}

if (isset($data["idDepto"]) and $data["idDepto"] > 0) {
    $query .= " AND d.id = ?";
    $params[] = $data["idDepto"];
}
if (isset($data["idLocalidad"]) and $data["idLocalidad"] > 0) {
    $query .= " AND l.id = ?";
    $params[] = $data["idLocalidad"];
}
if (isset($data["idOperacion"]) and $data["idOperacion"] > 0) {
    $query .= " AND o.id = ?";
    $params[] = $data["idOperacion"];
}
if (isset($data["precioMin"]) and $data["precioMin"] > 0) {
    $query .= " AND p.precio >= ?";
    $params[] = $data["precioMin"];
}
if (isset($data["precioMax"]) and $data["precioMax"] > 0) {
    $query .= " AND p.precio <= ?";
    $params[] = $data["precioMax"];
}

if ($search !== "") {
    $query .= " AND MATCH(p.titulo, p.descr, p.ubicacion) AGAINST (? IN NATURAL LANGUAGE MODE) ";
    $params[] = $search;

    $query .= " ORDER BY MATCH(p.titulo, p.descr, p.ubicacion) AGAINST (? IN NATURAL LANGUAGE MODE) DESC ";
    $params[] = $search;
} else {
    $query .= " ORDER BY p.id DESC ";
}

$query .= " LIMIT ? OFFSET ? ";
$params[] = $limit;
$params[] = $offset;

$result = execQuery($query, $params);
$salida = [];
if ($result) {
    $ids = [];
    $ids = array_map(function ($item) {
        return $item->id;
    }, $result);
    $ids = array_values(array_filter($ids, fn($v) => $v !== null));

    $fotos = execQuery("SELECT * FROM foto_prop WHERE idProp IN (" . implode(", ", $ids) . ")");
    $specs = execQuery("SELECT spec_prop.*, especificacion.Nombre, unidad, icon FROM spec_prop INNER JOIN especificacion ON especificacion.id = idSpec WHERE idProp IN (" . implode(", ", $ids) . ") ORDER By especificacion.orden");
    foreach ($result as $propiedad) {
        $propiedad->fotos = array_values(array_filter($fotos, fn($v) => $v->idProp == $propiedad->id));
        $propiedad->specs = array_values(array_filter($specs, fn($v) => $v->idProp == $propiedad->id));
        $salida[] = $propiedad;
    }
} else {
    $salida = $result;
}

echo json_encode($salida);
