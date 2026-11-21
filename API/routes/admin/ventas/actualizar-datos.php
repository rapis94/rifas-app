<?php
try {
    $id = filter_var($_POST['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    $nombre = $_POST['Nombre'] ?? null;
    $telefono = $_POST['Telefono'] ?? null;
    $telefono2 = $_POST['Telefono2'] ?? '';

    if (!$id || !is_string($nombre) || !is_string($telefono) || !is_string($telefono2) || trim($nombre) === '' || trim($telefono) === '') {
        http_response_code(400);
        echo json_encode(['exito' => false, 'mensaje' => 'Ingresá un nombre y un teléfono válidos.']);
        return;
    }

    $query = 'SELECT venta.id FROM venta WHERE venta.id = ?';
    $params = [$id];
    if ($usuario->tipoUsuario != 1) {
        $query .= ' AND EXISTS (SELECT 1 FROM numero JOIN rifapp ON rifapp.id = numero.idRifa WHERE numero.idVenta = venta.id AND rifapp.idUsuario = ?)';
        $params[] = $usuario->id;
    }
    if (!execQuery($query, $params)) {
        http_response_code(404);
        echo json_encode(['exito' => false, 'mensaje' => 'No se encontró la venta.']);
        return;
    }

    $venta = ['Nombre' => trim($nombre), 'Telefono' => trim($telefono), 'Telefono2' => trim($telefono2)];
    execQuery('UPDATE venta SET Nombre = ?, Telefono = ?, Telefono2 = ? WHERE id = ?', [$venta['Nombre'], $venta['Telefono'], $venta['Telefono2'], $id]);
    echo json_encode(['exito' => true, 'venta' => $venta]);
} catch (Throwable $e) {
    error_log('Error al actualizar datos de venta: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['exito' => false, 'mensaje' => 'No se pudieron guardar los datos de la venta.']);
}
