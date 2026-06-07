<?php
$deptos = execQuery("SELECT * FROM banner");
echo json_encode($deptos);