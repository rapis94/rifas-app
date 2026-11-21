<?php
$local = __DIR__ . '/config.local.php';
$private = is_file($local) ? require $local : [];
return array_merge([
    'api' => 'https://api-rifapp.mew.uy',
    'rifa_id' => 8,
    'precio' => 150,
    'site_url' => 'https://ghrifa.mew.uy', // URL pública HTTPS, sin barra final
    'mp_access_token' => 'APP_USR-8582515160899310-111923-4b08d122945313d3295060272db53b43-53737803', // Access token privado de Mercado Pago
    'mp_webhook_secret' => '46d973e7d85fb17825de60174a0eb97ef9ce409f01f06dc07134abd09dcd0646', // Clave secreta de las notificaciones
    'whatsapp' => '59899705542', // Opcional: número internacional, solo dígitos
], $private);
