# Rifa solidaria por Melanie

El sitio usa la rifa 8 y registra las ventas en Rifapp. Hay dos opciones: ayuda para pagar y Mercado Pago. La primera muestra los medios de colaboración y, si se configura un número, un enlace a WhatsApp. La segunda crea una preferencia y confirma los pagos aprobados mediante notificaciones.

## Configuración

Copiar `config.local.example.php` como `config.local.php` y completar:

- `site_url`: URL pública HTTPS del sitio, sin barra final.
- `mp_access_token`: access token privado de Mercado Pago.
- `mp_webhook_secret`: clave secreta de notificaciones de la aplicación.
- `whatsapp`: opcional; número internacional sin `+` ni espacios.

`config.local.php` está excluido por la regla `config.*` de `.gitignore`. Mantenerlo privado y fuera del control de versiones. El pago online solo se habilita cuando se completan la URL, el token y la clave del webhook. Configurar en Mercado Pago las notificaciones de pagos a `https://TU-DOMINIO/php/confirmar.php` usando la clave correspondiente. La URL debe ser accesible desde Internet. Usar credenciales de prueba y verificar la integración antes de aceptar pagos reales.

La venta se registra antes de iniciar el pago. Si falla la creación de la preferencia, se ofrece reintentar para la misma venta mientras se conserve la página y la sesión; si se pierde la sesión, contactar a los organizadores con el número de venta. El regreso desde Mercado Pago no confirma el pago: la confirmación depende de la notificación y Rifapp.

Para producción, desplegar también la actualización de `API/routes/public/data/comprar-numero.php` que impide sobrescribir números ya vendidos. El navegador necesita acceso a la API y CORS configurado. El servidor necesita PHP con cURL y sesiones. Para una revisión local, ejecutar `php -S 127.0.0.1:8080` desde esta carpeta; Apache con `.htaccess` permite atribuir ventas mediante `/{vendedor}`.

## Pruebas sin clave de webhook

Para probar Checkout Pro sin confirmación automática, establecer `'mp_test_mode' => true` en `config.local.php` y usar un access token de prueba con prefijo `TEST-`. El sitio necesita igualmente una URL HTTPS para el retorno. Se usa `sandbox_init_point` y no se envía `notification_url` cuando falta la clave. Las notificaciones configuradas directamente en Mercado Pago pueden seguir enviándose, pero el receptor las rechazará sin clave. El pago no se confirma en Rifapp sin un webhook configurado. La venta se registra en la API configurada, que puede ser de producción: usar una API y una rifa de prueba antes de hacer pruebas de compra. Para producción, desactivar el modo de prueba y configurar la clave secreta.
