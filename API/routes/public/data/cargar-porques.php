<?php
$deptos = execQuery("SELECT * FROM porque ORDER BY orden");
echo json_encode($deptos);