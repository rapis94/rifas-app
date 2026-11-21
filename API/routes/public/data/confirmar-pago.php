<?php
// /public/data/confirmar-pago
$pago = $_POST;

if (($pago["status"] ?? null) === "approved") {
    $idVenta = $pago["external_reference"] ?? null;

    if (!$idVenta) {
        error_log("confirmar-pago: falta external_reference");
        exit();
    }

    $conn = getConnection();
    $conn->begin_transaction();

    try {
        $stmt = $conn->prepare("UPDATE venta SET estado='confirmado' WHERE id=?");
        $stmt->bind_param("i", $idVenta);
        $stmt->execute();

        $stmt2 = $conn->prepare("UPDATE numero SET estado='comprado' WHERE idVenta=?");
        $stmt2->bind_param("i", $idVenta);
        $stmt2->execute();

        $conn->commit();
    } catch (Exception $e) {
        $conn->rollback();
        error_log("Error confirmando venta $idVenta: " . $e->getMessage());
    }
}