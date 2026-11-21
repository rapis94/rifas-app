<?php
$shareImage = rtrim($config['site_url'], '/') . '/assets/portada5.jpeg';
$shareImageEscaped = htmlspecialchars($shareImage, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
?>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rifa solidaria por Melanie</title>
  <meta name="description" content="Conocé a Melanie y acompañala participando en su rifa solidaria.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Rifa solidaria por Melanie">
  <meta property="og:description" content="Una historia, muchos sueños y un camino por recorrer. Sumate a la rifa solidaria.">
  <meta property="og:image" content="<?= $shareImageEscaped ?>">
  <meta property="og:image:secure_url" content="<?= $shareImageEscaped ?>">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="2040">
  <meta property="og:image:height" content="942">
  <meta property="og:image:alt" content="Rifa solidaria para acompañar a Melanie">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Rifa solidaria por Melanie">
  <meta name="twitter:description" content="Una historia, muchos sueños y un camino por recorrer. Sumate a la rifa solidaria.">
  <meta name="twitter:image" content="<?= $shareImageEscaped ?>">
  <link rel="stylesheet" href="css/melanie.css?v=<?= md5_file(__DIR__ . '/../css/melanie.css') ?>">
  <script src="js/melanie.js?v=<?= md5_file(__DIR__ . '/../js/melanie.js') ?>" defer></script>
</head>