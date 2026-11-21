<?php
$idVenta = $_POST["idVenta"];
$result = execQuery("SELECT COUNT(*) as cant FROM numero WHERE idVenta=?", [$idVenta]);
$cant = 0;
if($result){
    $cant = $result[0];
}

if ($cant === 0) {
    http_response_code(404);
    echo json_encode(["mensaje" => "Venta no encontrada"]);
    exit();
}

echo json_encode($cant);
