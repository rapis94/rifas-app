<?php
$deptos = execQuery("SELECT * FROM empresa");
echo json_encode($deptos);