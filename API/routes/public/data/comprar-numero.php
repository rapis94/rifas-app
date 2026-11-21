<?php
$idRifa = $_POST["idRifa"] ?? 0;
$numeros = $_POST["numeros"] ?? [];
$vendedor = $_POST["vendedor"] ?? NULL;
$venta = $_POST["datos"] ?? [];

if ($idRifa === 0 || empty($numeros) || empty($venta)) {
    http_response_code(500);
    echo json_encode(["code" => 500, "mensaje" => "Falta información en la solicitud"]);
    exit();
}

$conn = getConnection();

try {

    $conn->begin_transaction();

    $stmt = $conn->prepare("
        INSERT INTO venta
        (Nombre, Telefono, Telefono2, idVendedor, fecha)
        VALUES (?,?,?,?,?)
    ");
    if ($vendedor) {
        $look = execQuery("SELECT * FROM vendedor WHERE link_name=?", [$vendedor]);
        $vendedor = $look ? $look[0]->id : NULL;
    }
    $tel2 = $venta["tel2"] ?? '';
    $vendedor = $vendedor == "" ? NULL : $vendedor;
    $fecha =date("Y-m-d H:i:s");
    $stmt->bind_param(
        "sssis",
        $venta["Nombre"],
        $venta["tel1"],
        $tel2,
        $vendedor,
        $fecha
    );

    $stmt->execute();

    $idVenta = $conn->insert_id;

    $stmt = $conn->prepare("
        UPDATE numero
        SET estado='comprado',
            mensaje=?, idVenta=?
        WHERE idRifa=? AND numero=? AND estado='disponible'
    ");

    $mensaje = $venta["mensaje"] ?? '';

    foreach ($numeros as $numero) {

        $stmt->bind_param(
            "siii",
            $mensaje,
            $idVenta,
            $idRifa,
            $numero
        );

        $stmt->execute();
        if ($stmt->affected_rows !== 1) {
            $conn->rollback();
            http_response_code(409);
            echo json_encode(["exito" => false, "mensaje" => "Uno o más números ya no están disponibles. Actualizá la lista e intentá nuevamente."]);
            exit();
        }
    }

    $conn->commit();
    require_once __DIR__ . '/../../../core/venta_mail_template.php';
    $html = plantillaVenta($venta, $numeros, (int) $idVenta, (int) $idRifa);
    $destinatarios = ['alejandro@vanillasoftworks.com'];
    if ((int) $idRifa === 8) {
        $destinatarios[] = 'juan.porta.montesdeoca@gmail.com';
    }
    foreach ($destinatarios as $destinatario) {
        $mail = enviarMail($destinatario, 'Nueva venta - Notificación automática Rifapp', $html);
        if (empty($mail['success'])) {
            error_log('Rifapp: no se pudo enviar una notificación de venta.');
        }
    }
    echo json_encode(["exito" => true, "codigo" => 200, "idVenta" => $idVenta]);

} catch (Exception $e) {

    $conn->rollback();

    $logFile = 'errores';

    $error = "[" . date('Y-m-d H:i:s') . "] " . PHP_EOL;
    $error .= "Mensaje: " . $e->getMessage() . PHP_EOL;
    $error .= "Archivo: " . $e->getFile() . PHP_EOL;
    $error .= "Línea: " . $e->getLine() . PHP_EOL;
    $error .= "Trace: " . $e->getTraceAsString() . PHP_EOL;
    $error .= str_repeat("-", 80) . PHP_EOL;

    file_put_contents($logFile, $error, FILE_APPEND);

    http_response_code(500);
    echo json_encode(["exito" => false, "codigo" => 500, "mensaje" => "Hubo un error al ingresar la rifa"]);
}
