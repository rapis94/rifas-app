<?php

$id = $_POST["id"] ?? false;
$search = trim($_POST["search"] ?? "");
$page = max(1, (int)($_POST["page"] ?? 1));

if (!$id) {
    echo json_encode([
        "success" => false,
        "message" => "ID de rifa requerido"
    ]);
    exit;
}

$limit = 100;
$offset = ($page - 1) * $limit;

$where = ["idRifa = ?"];
$params = [$id];

if ($search !== "") {
    $where[] = "numero LIKE ?";
    $params[] = "%{$search}%";
}

$whereSql = implode(" AND ", $where);

/* Total de registros */

$queryTotal = "
    SELECT COUNT(*) AS total
    FROM numero
    WHERE {$whereSql}
";

$total = execQuery($queryTotal, $params)[0]->total ?? 0;

/* Datos */

$query = "
    SELECT *
    FROM numero
    WHERE {$whereSql}
    ORDER BY numero ASC
    LIMIT {$limit}
    OFFSET {$offset}
";

$numeros = execQuery($query, $params);

echo json_encode([
    "success" => true,
    "page" => $page,
    "perPage" => $limit,
    "total" => (int)$total,
    "totalPages" => ceil($total / $limit),
    "data" => $numeros
]);