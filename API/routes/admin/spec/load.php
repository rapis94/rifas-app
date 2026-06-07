<?php
$result = execQuery("SELECT * FROM especificacion");

if($result){
    echo json_encode($result);
}else{
    echo json_encode([]);
}