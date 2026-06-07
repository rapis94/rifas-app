<?php
$deptos = execQuery("SELECT * FROM metodo_pago");
echo json_encode($deptos);