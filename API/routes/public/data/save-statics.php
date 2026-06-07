<?php
$data = $_POST;
$ip = $_SERVER["REMOTE_ADDR"];
$query = "INSERT INTO search_insights (tabla, idFK, valorExtra, ip, fecha) VALUES ";
$params = [];
$first = true;
foreach ($data as $key => $dato) {
    if ($dato == 0) {
        continue;
    } else {
        if ($key != "specs") {

            if ($first) {
                $first = false;
            } else {
                $query .= ", ";
            }
        }
    }
    switch ($key) {
        case "idOperacion":
            $query .= "(?, ?, '', '$ip', '".date("Y-m-d H:i:s")."')";
            $params[] = "operacion";
            $params[] = $dato;
            break;
        case "idLocalidad":
            $query .= "(?, ?, '', '$ip', '".date("Y-m-d H:i:s")."')";
            $params[] = "localidad";
            $params[] = $dato;
            break;
        case "idDepto":
            $query .= "(?, ?, '', '$ip', '".date("Y-m-d H:i:s")."')";
            $params[] = "departamento";
            $params[] = $dato;
            break;
        case "precioMin":
            $query .= "(?, ?, '', '$ip', '".date("Y-m-d H:i:s")."')";
            $params[] = "precioMin";
            $params[] = $dato;
            break;
        case "precioMax":
            $query .= "(?, ?, '', '$ip', '".date("Y-m-d H:i:s")."')";
            $params[] = "precioMax";
            $params[] = $dato;
            break;
        case "specs":
            $dato = explode(";", $dato);
            if (is_array($dato)) {
                foreach ($dato as $spec) {
                    if ($first) {
                        $first = false;
                    } else {
                        $query .= ", ";
                    }
                    $query .= "(?, ?, ?, '$ip', '".date("Y-m-d H:i:s")."')";

                    $out = explode("-", $spec);
                    $out2 = explode(",", $out[1]);
                    $params[] = "especificacion";
                    $params[] = (int) $out2[0];
                    $params[] = $out[0] . "-" . ($out2[1] ?? 0);
                }
            }
            break;
    }
   
    execQuery($query, $params, true);
}
