<?php
try {

    $idSucursal = $_GET["idSucursal"] ?? false;
    $idVenta = $_POST["id"];
    if (!$idSucursal) {
        http_response_code(401);

        echo json_encode(["codigo" => 401, "mensaje" => "Falta sucursal"]);
        exit;
    }

    $query = "SELECT venta.*, usuario.Nombre as responsable FROM venta, usuario WHERE idVendedor = usuario.id and venta.idSucursal = ? and venta.id = ?";
    $params = [$idSucursal, $idVenta];

    $result = execQuery($query, $params);


    if ($result) {
        $venta = $result[0];
        $cliente = execQuery("SELECT * FROM cliente WHERE id=?", [$venta->idCliente]);
        $articulos = execQuery("SELECT articulo.*, articulo.precioVenta precioVentaOr, item_venta.precioVenta, cantidad, obs, categoria.Nombre nombreCategoria FROM articulo, item_venta, categoria WHERE idCategoria = categoria.id and item_venta.idArticulo = articulo.id AND item_venta.idVenta=?", [$venta->id]);
        $venta->cliente = $cliente ? $cliente[0] : null;
        $venta->articulos = $articulos ? $articulos : [];
        echo json_encode(["exito" => true, "venta" => $venta]);
    } else {
        echo json_encode(["exito" => true, "venta" => null]);
    }
} catch (Error $e) {
    http_response_code(500);
    $logFile = 'errores';

    $error = "[" . date('Y-m-d H:i:s') . "] " . PHP_EOL;
    $error .= "Mensaje: " . $e->getMessage() . PHP_EOL;
    $error .= "Archivo: " . $e->getFile() . PHP_EOL;
    $error .= "Línea: " . $e->getLine() . PHP_EOL;
    $error .= "Trace: " . $e->getTraceAsString() . PHP_EOL;
    $error .= str_repeat("-", 80) . PHP_EOL;

    file_put_contents($logFile, $error, FILE_APPEND);
    echo json_encode(["codigo" => 500, "mensaje" => "Hubo un error al leer las ventas"]);
}
