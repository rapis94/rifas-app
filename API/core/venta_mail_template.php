<?php
function plantillaVenta(array $venta, array $numeros, int $idVenta, int $idRifa): string
{
    $nombreCorreo = htmlspecialchars((string) $venta["Nombre"], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $telefonoCorreo = htmlspecialchars((string) $venta["tel1"], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $numerosCorreo = htmlspecialchars(implode(', ', $numeros), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $ventaCorreo = (int) $idVenta;
    $rifaCorreo = (int) $idRifa;
    $html = '
    <!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
    <body style="margin:0;padding:0;background:#f2f5fa;font-family:Arial,Helvetica,sans-serif;color:#17243a;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f5fa;"><tr><td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border-radius:14px;overflow:hidden;">
          <tr><td style="background:#10254a;padding:28px 32px;">
            <img src="https://api-rifapp.mew.uy/fotos/rifapp-logo.png" alt="Rifapp" width="150" style="display:block;max-width:150px;height:auto;">
          </td></tr>
          <tr><td style="padding:32px;">
            <p style="margin:0 0 12px;color:#3865a4;font-size:12px;font-weight:bold;letter-spacing:1px;">NOTIFICACIÓN DE VENTA</p>
            <h1 style="margin:0 0 12px;color:#10254a;font-size:26px;">¡Hay una nueva venta!</h1>
            <p style="margin:0 0 24px;color:#4b5c73;line-height:1.6;">Se registró una nueva compra en Rifapp. Estos son los datos para que puedas hacer su seguimiento.</p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fc;border-radius:10px;">
              <tr><td style="padding:18px 20px 8px;color:#52647c;font-size:13px;">VENTA</td><td style="padding:18px 20px 8px;color:#52647c;font-size:13px;">RIFA</td></tr>
              <tr><td style="padding:0 20px 18px;font-size:18px;font-weight:bold;">#' . $ventaCorreo . '</td><td style="padding:0 20px 18px;font-size:18px;font-weight:bold;">#' . $rifaCorreo . '</td></tr>
            </table>
            <h2 style="margin:28px 0 12px;color:#10254a;font-size:17px;">Datos de la compra</h2>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="line-height:1.6;font-size:15px;">
              <tr><td style="padding:8px 0;color:#52647c;">Nombre</td><td style="padding:8px 0;text-align:right;font-weight:bold;">' . $nombreCorreo . '</td></tr>
              <tr><td style="padding:8px 0;color:#52647c;">Teléfono</td><td style="padding:8px 0;text-align:right;font-weight:bold;">' . $telefonoCorreo . '</td></tr>
              <tr><td style="padding:8px 0;color:#52647c;vertical-align:top;">Números</td><td style="padding:8px 0;text-align:right;font-weight:bold;word-break:break-word;">' . $numerosCorreo . '</td></tr>
            </table>
            <p style="margin:24px 0 0;color:#52647c;font-size:13px;line-height:1.5;">La venta fue registrada. Consultá su estado en Rifapp para verificar el pago.</p>
          </td></tr>
          <tr><td style="padding:20px 32px;border-top:1px solid #e5ebf3;color:#6d7c90;font-size:12px;">Notificación automática de Rifapp</td></tr>
        </table>
      </td></tr></table>
    </body></html>';
    return $html;
}
