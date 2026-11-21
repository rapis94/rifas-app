<?php
try {
    $query = "SELECT id, Nombre, precio FROM rifapp WHERE estado != 'eliminada'";
    $params = [];
    if ($usuario->tipoUsuario != 1) {
        $query .= ' AND idUsuario = ?';
        $params[] = $usuario->id;
    }
    echo json_encode(execQuery($query, $params) ?: []);
} catch (Throwable $e) {
    error_log('Error al cargar rifas para ventas: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['exito' => false, 'mensaje' => 'No se pudieron cargar las rifas.']);
}
