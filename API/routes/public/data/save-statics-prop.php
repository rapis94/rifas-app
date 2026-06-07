<?php
$data = $_POST;
$ip = $_SERVER["REMOTE_ADDR"];
$query = "INSERT INTO estadistica_prop (idTipo, ip, idProp, fecha) VALUES (?, '$ip', ?, '".date("Y-m-d H:i:s")."')";;

execQuery($query, [$data["idTipo"], $data["idProp"]]);
