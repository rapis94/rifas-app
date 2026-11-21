<?php
session_start();
$config = require __DIR__ . '/config.php';
$path = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
if ($path !== '' && strpos($path, '/') === false && $path !== 'index.php') {
    $_SESSION['vendedor'] = $path;
}
$vendedor = $_SESSION['vendedor'] ?? '';
?>
<!DOCTYPE html>
<html lang="es">
<?php include __DIR__ . '/partial/head.php'; ?>
<body>
<?php include __DIR__ . '/partial/header.php'; ?>
<main><?php include __DIR__ . '/views/front.php'; ?></main>
<?php include __DIR__ . '/partial/footer.php'; ?>
<a class="floating-raffle" href="#rifa">Ver rifa <span aria-hidden="true">↑</span></a>
<script>window.rifappConfig = <?= json_encode(['api' => $config['api'], 'id' => $config['rifa_id'], 'precio' => $config['precio'], 'vendedor' => $vendedor, 'mercadopago' => (bool)($config['mp_access_token'] && ($config['mp_webhook_secret'] || ($config['mp_test_mode'] && str_starts_with($config['mp_access_token'], 'TEST-'))) && filter_var($config['site_url'], FILTER_VALIDATE_URL) && parse_url($config['site_url'], PHP_URL_SCHEME) === 'https'), 'whatsapp' => preg_replace('/\\D/', '', $config['whatsapp'])], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;</script>
<script src="js/rifapp.js?v=<?= md5_file(__DIR__ . '/js/rifapp.js') ?>" defer></script>
</body>
</html>


