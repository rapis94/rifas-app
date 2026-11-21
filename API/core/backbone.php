<?php
error_reporting(E_ALL);
date_default_timezone_set("America/Argentina/Buenos_Aires");

function getConnection()
{

    $datos = Config();

    $conn = new mysqli($datos[0], $datos[1], $datos[2], $datos[3]);
    if ($conn->connect_error) {
        throw new Exception("Conexión fallida: " . $conn->connect_error);
    }
    $conn->set_charset("utf8mb4");
    return $conn;
}

function debugQuery(string $query, array $params, mysqli $conn): string
{
    if (!$params)
        return $query;

    $parts = explode('?', $query);
    $out = $parts[0];

    foreach ($params as $i => $p) {
        if ($p === null) {
            $val = "NULL";
        } elseif (is_int($p) || is_float($p)) {
            $val = (string) $p;
        } elseif (is_bool($p)) {
            $val = $p ? "1" : "0";
        } else {
            // Escapa como lo haría MySQL
            $val = "'" . $conn->real_escape_string((string) $p) . "'";
        }

        $out .= $val . ($parts[$i + 1] ?? '');
    }

    return $out;
}

function execQuery(string $query, array $params = [], $debug = false)
{
    $conn = getConnection();
    $stmt = $conn->prepare($query);
    if (!$stmt) {
        throw new Exception("Error al preparar la consulta: " . $conn->error);
    }

    if (!empty($params)) {
        $types = '';
        foreach ($params as $param) {
            if (is_int($param)) {
                $types .= 'i';
            } elseif (is_float($param)) {
                $types .= 'd';
            } elseif (is_string($param)) {
                $types .= 's';
            } else {
                $types .= 'b';
            }
        }

        $stmt->bind_param($types, ...$params);
    }

    if (!$stmt->execute()) {
        throw new Exception("Error al ejecutar la consulta: " . $stmt->error);
    }

    $result = $stmt->get_result();
    if ($debug) {
        var_dump(debugQuery($query, $params, $conn));
    }
    if ($result !== false) {
        $stmt->close();
        $data = [];
        while ($obj = $result->fetch_object()) {
            $data[] = $obj;
        }

        return count($data) > 0 ? $data : false;
    } else {
        $insertId = $stmt->insert_id;
        $affectedRows = $stmt->affected_rows;
        $stmt->close();

        if ($insertId > 0) {
            return $insertId;
        } elseif ($affectedRows > 0) {
            return $affectedRows;
        } else {
            return false;
        }
    }
}

function execTransaction(array $queries)
{
    $conn = getConnection();
    $conn->begin_transaction();

    try {
        foreach ($queries as $item) {
            $query = $item['query'];
            $params = $item['params'] ?? [];

            $stmt = $conn->prepare($query);
            if (!$stmt) {
                throw new Exception("Error al preparar: " . $conn->error);
            }

            if (!empty($params)) {
                $types = '';
                foreach ($params as $param) {
                    if (is_int($param)) {
                        $types .= 'i';
                    } elseif (is_float($param)) {
                        $types .= 'd';
                    } elseif (is_string($param)) {
                        $types .= 's';
                    } else {
                        $types .= 'b';
                    }
                }
                $stmt->bind_param($types, ...$params);
            }

            if (!$stmt->execute()) {
                throw new Exception("Error al ejecutar: " . $stmt->error);
            }

            $stmt->close();
        }

        $conn->commit();
        return true;
    } catch (Exception $e) {
        $conn->rollback();
        throw new Exception("Transacción fallida: " . $e->getMessage());
    }
}

function generatePlaceHolders($cantidad)
{
    $output = "";
    for ($i = 0; $i < $cantidad; $i++) {
        if ($i > 0) {
            $output .= ",";
        }
        $output .= "?";
    }
    return $output;
}

function hash_password($password)
{
    return hash('sha256', SALT . $password);
}

function Conectar()
{

    $datos = Config();
    $conn = mysqli_connect($datos[0], $datos[1], $datos[2], $datos[3]);
    mysqli_set_charset($conn, "utf8");

    if (!$conn) {

        echo json_encode(0);
    }

    return $conn;
}



function generate_string($input, $strength = 16)
{
    $input_length = strlen($input);
    $random_string = '';
    for ($i = 0; $i < $strength; $i++) {
        $random_character = $input[mt_rand(0, $input_length - 1)];
        $random_string .= $random_character;
    }

    return $random_string;
}

function convertDate($fecha, $tipo = 1)
{
    $date = date_create_from_format("Y-m-d H:i:s", $fecha);
    if ($tipo == 1) {
        return $date->format("d-m-Y H:i:s");
    } else {
        return $date;
    }
}

function processBase64Imgs($foto, $baseDir = "./", $raiz = "")
{
    try {
        if (empty($foto["base64"]))
            throw new Error("No existe la propiedad 'base64'");

        $dataUrl = $foto["base64"];

        if (!preg_match('#^data:image/webp;base64,#', $dataUrl)) {
            throw new Error("No se recibió un webp");
        }

        $b64 = preg_replace('#^data:image/webp;base64,#', '', $dataUrl);
        $b64 = str_replace(' ', '+', $b64);
        $bin = base64_decode($b64, true);

        if ($bin === false) {
            throw new Error("No fue posible crear el binario");
        }

        $originalName = $raiz . uniqid();
        $safeBase = pathinfo($originalName, PATHINFO_FILENAME);
        $safeBase = preg_replace('/[^a-zA-Z0-9_\-]/', '_', $safeBase);

        $filename = $safeBase . ".webp";
        $fullpath = $baseDir . "/" . $filename;

        if (file_exists($fullpath)) {
            $filename = $safeBase . "_" . uniqid() . ".webp";
            $fullpath = $baseDir . "/" . $filename;
        }

        file_put_contents($fullpath, $bin);

        return $filename;
    } catch (Error $e) {
        var_dump($e);
    }
}

function getBrowser($user_agent)
{

    if (strpos($user_agent, 'MSIE') !== FALSE) {
        return 'Internet explorer';
    } elseif (strpos($user_agent, 'Edge') !== FALSE) { //Microsoft Edge
        return 'Microsoft Edge';
    } elseif (strpos($user_agent, 'Trident') !== FALSE) { //IE 11
        return 'Internet explorer';
    } elseif (strpos($user_agent, 'Opera Mini') !== FALSE) {
        return "Opera Mini";
    } elseif (strpos($user_agent, 'Opera') !== FALSE || strpos($user_agent, 'OPR') !== FALSE) {
        return "Opera";
    } elseif (strpos($user_agent, 'Firefox') !== FALSE) {
        return 'Mozilla Firefox';
    } elseif (strpos($user_agent, 'Chrome') !== FALSE) {
        return 'Google Chrome';
    } elseif (strpos($user_agent, 'Safari') !== FALSE) {
        return "Safari";
    } else {
        return $user_agent;
    }
}
