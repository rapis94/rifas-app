<?php
$data = $_POST;

$query = "
SELECT p.*, d.Nombre AS Departamento, l.Nombre AS Localidad, o.Nombre Operacion, idDepto
FROM propiedad p
JOIN localidad   l ON l.id = p.idLocalidad
JOIN departamento d ON d.id = l.idDepto
JOIN operacion o ON o.id = idOperacion
";

$query .= " WHERE p.id=?";
$params = [$data["id"]];

$propiedad = execQuery($query, $params);
if ($propiedad) {
    $propiedad = $propiedad[0];
    $vendedor = execQuery("SELECT fullNombre, profPic, empresa.Nombre, img, telefono FROM usuario LEFT JOIN empresa ON idEmpresa = empresa.id  WHERE usuario.id=?",[$propiedad->idVendedor])[0];
    $fotos = execQuery("SELECT * FROM foto_prop WHERE idProp = ?", [$data["id"]]);
    $specs = execQuery("SELECT spec_prop.*, especificacion.Nombre, unidad, icon FROM spec_prop INNER JOIN especificacion ON especificacion.id = idSpec WHERE idProp = ? ORDER By Nombre", [$data["id"]]);
    $propiedad->fotos = $fotos ? $fotos : [];
    $propiedad->specs = $specs ? $specs : [];
    $propiedad->vendedor = $vendedor;
    echo json_encode($propiedad);
} else {
    echo json_encode(false);
}
