<?php
$deptos = execQuery("SELECT * FROM sucursal");
echo json_encode($deptos);