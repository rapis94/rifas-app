<?php
$deptos = execQuery("SELECT * FROM operacion");
echo json_encode($deptos);