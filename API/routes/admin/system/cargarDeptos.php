<?php
$deptos = execQuery("SELECT * FROM departamento");
echo json_encode($deptos);