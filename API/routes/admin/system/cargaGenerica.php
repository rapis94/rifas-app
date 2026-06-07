<?php
try {
    if ($_POST["data"] == "usuario")
        return http_response_code(401);
    $query = "SELECT * FROM {$_POST['data']}";
    if(isset($_POST["order"])){
        $query .= " ORDER By {$_POST["order"]}";
    }
    $data = execQuery($query);
    echo json_encode($data);
} catch (Exception $e) {
    var_dump($e);
    http_response_code(500);
}
