<?php
session_start();

include_once "php/RestoData.php";
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = explode("/", trim($path, "/"));



?>

<!DOCTYPE HTML>
<html>

<?php
include_once "./partial/head.php";
?>

<?php
include_once "./partial/header.php";


switch (count($path)) {
  case 0:

    $view = "front";
    break;

  case 1:
    switch ($path[0]) {
      case "gracias":
        $view = "gracias";
        break;
      case "error":
        $view = "error";
        break;
      default:
        $_SESSION["vendedor"] = $path[0];
        $view = "front";
    }

    break;




  default:
    http_response_code(404);
    exit("404");
}
include __DIR__ . "/views/$view.php";
?>
<?php
include_once "./partial/modal.php";
include_once "./partial/footer.php"; ?>

</html>