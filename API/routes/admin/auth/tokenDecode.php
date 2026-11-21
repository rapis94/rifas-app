<?php
if($user){
    echo json_encode($user);
}else{
    http_response_code(401);
}