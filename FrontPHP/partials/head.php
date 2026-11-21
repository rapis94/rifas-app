
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <?php
  if ($item) {
    ?>
    <meta property="og:title" content="<?= RESTAURANTE . " - " . htmlspecialchars($titulo) ?>" />
    <meta property="og:description" content="<?= htmlspecialchars($descripcion) ?>" />
    <meta property="og:image" content="<?= htmlspecialchars($imagen) ?>" />
    <meta property="og:type" content="website" />
    <title><?= RESTAURANTE . " - " . htmlspecialchars($titulo) ?></title>

    <?php
  } else {
    if ($categoria) {
      ?>
      <meta property="og:title" content="<?= RESTAURANTE . " - " . htmlspecialchars($titulo) ?>" />
      <meta property="og:image" content="<?= htmlspecialchars($imagen) ?>" />
      <title><?= RESTAURANTE . " - " . htmlspecialchars($titulo) ?></title>

      <meta property="og:type" content="website" />
      <?php
    } else {
      ?>
      <title><?= RESTAURANTE ?></title>
      <meta property="og:title" content="<?= RESTAURANTE ?>" />
      <meta name="description" content="">
      <meta property="og:description" content="<?= DESCRIPCION ?>">

      <meta property="og:image" content="<?= SERVER_API . "/fotos/logo.webp" ?>">
      <?php
    }
  }

  ?>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link href="/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="/css/main.css?=97">
  <link rel="stylesheet" href="/css/carta.css?=97">
  <link rel="stylesheet" href="/css/animaciones.css?=97">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">

</head>