<?php

$result = execQuery("SELECT * FROM especificacion ORDER By tipoValor, Nombre");

echo json_encode($result);