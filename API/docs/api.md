# Referencia de la API

## Transporte y autenticación

La ruta `/public/data/cargar-rifas` ejecuta `routes/public/data/cargar-rifas.php`. Todas las rutas de las tablas se muestran sin `.php`. Se documenta `POST` como forma de consumo porque las rutas leen `$_POST`; el router no impone métodos por endpoint. `OPTIONS` responde con HTTP 200 y termina la ejecución. CORS permite cualquier origen y anuncia `GET`, `POST`, `OPTIONS` y las cabeceras `Content-Type`, `Authorization`, `auth`.

Enviar `Content-Type: application/json`. Los nombres de campos distinguen mayúsculas y minúsculas: por ejemplo, `Nombre` y `nombre` no son equivalentes.

### Inicio de sesión

`POST /public/login`, con `email` (correo o nombre de usuario) y `pass`:

```bash
curl -X POST 'http://localhost/public/login' \
  -H 'Content-Type: application/json' \
  -d '{"email":"usuario@example.com","pass":"CLAVE_DE_PRUEBA"}'
```

Respuesta satisfactoria:

```json
{
  "codigo": 200,
  "mensaje": "Sesión correcta",
  "sesion": {
    "token": "JWT",
    "usuario": {"id": 1, "Nombre": "usuario", "email": "usuario@example.com", "tipoUsuario": 1, "activo": 1, "profPic": ""}
  }
}
```

Credenciales inválidas o usuario inactivo producen HTTP 401. El JWT usa HS256 y contiene `iat`, `exp` y `datos`. La duración efectiva es `60 * 60 * 60 * 24` segundos (60 días); el argumento `$expSegundos` de `generarJWT()` no se utiliza.

Para las rutas administrativas:

```bash
curl -X POST 'http://localhost/admin/vendedores/list' \
  -H 'Content-Type: application/json' \
  -H 'auth: JWT_OBTENIDO_EN_LOGIN' \
  -d '{}'
```

El router busca la clave de cabecera `auth` tal como la entrega `getallheaders()`. La cabecera `Authorization` no se usa para verificar el token. La ausencia o invalidez del token produce HTTP 401. La comprobación general valida la firma y expiración, pero no vuelve a consultar si el usuario sigue activo.

## Rutas públicas

Todos los parámetros indicados se envían en el cuerpo JSON. `?` señala un parámetro opcional.

| Ruta | Parámetros | Respuesta y comportamiento |
| --- | --- | --- |
| `/public/data/cargar-rifas` | `desde?`, `hasta?` | Lista o `false`. Excluye rifas `eliminada`; filtra `fecha_sorteo` inclusive y agrega `premioName`, `premioDescr`, `fotos`. |
| `/public/data/cargar-rifa` | `id` | Lista de una rifa o `false`, con los mismos datos de premio. |
| `/public/data/cargar-numeros` | `id`, `search?`, `page?` | `{success, page, perPage, total, totalPages, data}`. Páginas de 100, desde 1; búsqueda parcial sobre `numero`. `data` puede ser `false`. Sin `id`: `{success:false,message}`. |
| `/public/data/cargar-premios` | `activos?`, `inactivos?`, `eliminados?` | `{exito:true,premios:[...]}`. Cada estado se excluye salvo que su bandera sea verdadera; enviar `activos:true` para consultar activos. |
| `/public/data/cargar-premio` | `id` | `{exito:true,articulo:{...}}`, con fotos en base64 y metadatos. Sin ID: HTTP 401; inexistente: HTTP 404. |
| `/public/data/comprar-numero` | `idRifa`, `numeros`, `datos`, `vendedor?` | Crea venta y asigna números. Devuelve `{exito:true,codigo:200,idVenta}`. Véase ejemplo. |
| `/public/data/confirmar-pago` | `status`, `external_reference` | Con `status:"approved"`, confirma la venta identificada por `external_reference` y marca sus números `comprado`. Cuerpo vacío. Otros estados no realizan cambios. |
| `/public/data/get-rifas-venta` | `idVenta` | Devuelve un objeto `{cant:...}` con la cantidad de números vinculados. El caso de cero tiene una comprobación defectuosa; no debe esperarse un 404 fiable. |

### Compra de números

```json
{
  "idRifa": 12,
  "numeros": [0, 7, 23],
  "vendedor": "alias-vendedor",
  "datos": {
    "Nombre": "Cliente de prueba",
    "tel1": "099000000",
    "tel2": "",
    "mensaje": "Mensaje opcional"
  }
}
```

`numeros` contiene los valores de los números, no sus ID de fila. `vendedor` se busca por `vendedor.link_name`; si no existe se utiliza `NULL`. `tel2` y `mensaje` son opcionales. La transacción inserta la venta y actualiza cada número a `comprado`, con `mensaje` e `idVenta`. Tras el commit se intenta enviar un correo de aviso; su resultado no forma parte de la respuesta.

La ruta no verifica disponibilidad, pertenencia efectiva de todos los números, precio ni cantidad de filas actualizadas. Una respuesta satisfactoria no demuestra que todos los números solicitados hayan sido asignados. No se crea una preferencia de pago ni se contacta a un proveedor de pagos en este código.

## Rutas administrativas

Todas requieren `auth`. El nombre `admin` no implica que todas validen `tipoUsuario == 1`: esa restricción se aplica explícitamente en `tokenVerification`; el listado de ventas filtra por propietario para otros tipos de usuario.

### Autenticación y rifas

| Ruta | Parámetros JSON | Respuesta y comportamiento |
| --- | --- | --- |
| `/admin/auth/tokenVerification` | Ninguno | `{codigo:200,mensaje,data}` para `tipoUsuario == 1`; HTTP 401 para otros tipos. |
| `/admin/auth/tokenDecode` | Ninguno | Devuelve los datos del token. |
| `/admin/rifas/add` | `Nombre`, `fecha_sorteo`, `numeros`, `precio`, `idPremio`, `descr?` | `{exito,mensaje}`. Genera números desde 0 hasta `numeros - 1`. |
| `/admin/rifas/update` | `id` y los campos de alta | `{exito,mensaje}`. Cambia los datos de la rifa; no regenera ni elimina filas de `numero`. |
| `/admin/rifas/delete` | `id` | `{exito,mensaje}`. Baja lógica: `estado='eliminada'`. |

### Premios e imágenes

| Ruta | Parámetros JSON | Respuesta y comportamiento |
| --- | --- | --- |
| `/admin/premio/add` | `Nombre`, `descr`, `fotos?` | `{exito,mensaje}`. Crea el premio en estado `activo`. |
| `/admin/premio/list` | `activos?`, `inactivos?`, `eliminados?` | Igual que el listado público de premios. |
| `/admin/premio/load` | `id` | Igual que la carga pública de un premio, incluido el nombre `articulo` en la respuesta. |
| `/admin/premio/update` | `id`, `Nombre`, `descr`, `fotos?`, `removedFotos?` | `{exito,mensaje}`. Reemplaza la lista de fotos y elimina del disco los nombres de `removedFotos`. |
| `/admin/premio/estado` | `idArt`, `estado`; query `idSucursal` | Actualiza la tabla `articulo`, no `premio`; es una ruta heredada pendiente de revisar. |

Una foto se representa como `{"name":"imagen.webp","base64":"data:image/webp;base64,..."}`. Las cargas devuelven además `width`, `height`, `size`, `type` y, para premios, `id`; si el archivo falta devuelven `name` y `missing:true`. El campo `premio.fotos` guarda una lista JSON de nombres. En `update`, omitir `fotos` deja esa lista vacía; para conservar imágenes debe revisarse el payload completo. La rama de alta con `name` que contiene `http` escribe en `foto_prop`, una tabla heredada.

### Vendedores y ventas

| Ruta | Parámetros JSON | Respuesta y comportamiento |
| --- | --- | --- |
| `/admin/vendedores/add` | `Nombre`, `link_name`, `telefono` | `{exito,mensaje}`. |
| `/admin/vendedores/update` | `id`, `Nombre`, `link_name`, `telefono` | `{exito,mensaje}`; sin ID válido, HTTP 400. |
| `/admin/vendedores/delete` | `id` | `{codigo,mensaje}`; eliminación física. |
| `/admin/vendedores/list` | `search?`, `rifa?` | Filtra nombre, teléfono o alias. Con `rifa`, agrega `Ventas`, contando números de ventas no canceladas; omite vendedores sin coincidencias. Puede devolver `false` cuando no hay resultados. |
| `/admin/ventas/cargar-ventas` | `desde?`, `hasta?`, `vendedor?`, `cliente?`, `estado?`, `rifa?` | Lista o `[]`, con `numeros` concatenados, `Rifa`, `idRifa`, `Vendedor`. Por defecto consulta el día actual. Para usuarios distintos del tipo 1 filtra `rifapp.idUsuario`. |
| `/admin/ventas/confirmar` | `id` | Establece `venta.estado='confirmado'`. Cuerpo vacío; no cambia números. |
| `/admin/ventas/cancelar` | `id` | Establece venta `cancelado` y números `disponible`. Cuerpo vacío; conserva `idVenta` y `mensaje` de los números. |

### Usuarios y utilidades

| Ruta | Parámetros | Respuesta y comportamiento |
| --- | --- | --- |
| `/admin/usuario/add` | JSON: `Nombre`, `fullNombre`, `telefono`, `email`, `newPassword`, `tipoUsuario`, `fotos?` | `{exito}`. Crea usuario activo y usa la primera foto para el perfil. Enviar explícitamente `newPassword`. |
| `/admin/usuario/update` | JSON: `id`, `Nombre`, `fullNombre`, `email`, `telefono`, `tipoUsuario`, `newPassword?`, `fotos?` | `{exito}` o error con código. Contraseña vacía conserva la anterior. |
| `/admin/usuario/get` | JSON: `id` | Objeto de usuario con fotos o `{mensaje}`. Usa `SELECT *`, incluido el hash de contraseña. |
| `/admin/usuario/list` | JSON: `search?` | Intenta listar usuarios; tiene una variable `$idSucursal` no definida, parámetros incompatibles y un filtro `and` sin `WHERE`. Requiere corrección antes de integrarlo. |
| `/admin/usuario/load` | JSON: `estado`, `tipoUsuario` | Filtra `activo` y tipo cuando son mayores a cero. Puede fallar por `$params` sin inicializar cuando no se agrega ningún filtro. Usa `SELECT *`. |
| `/admin/usuario/state-upd` | JSON: `state`, `id` | `{mensaje,codigo}`; puede devolver HTTP 500 si la actualización no cambia filas. |
| `/admin/system/cargarDeptos` | Ninguno | Contenido de `departamento` o `false`. |
| `/admin/system/cargaGenerica` | JSON: `data`, `order?` | Consulta la tabla indicada, salvo `usuario`. Interpola identificadores SQL sin lista permitida; requiere revisión. |
| `/admin/unidad/add` | Query: `idSucursal`; JSON: `Nombre`, `simbolo?` | `{exito,mensaje}`. |
| `/admin/unidad/list` | Query: `idSucursal` | `{exito:true,unidades}`; sin sucursal devuelve HTTP 401. |

## Errores

No hay una envoltura uniforme: conviven `codigo`, `code`, `exito`, `success`, `mensaje` y `message`. Una ruta inexistente devuelve HTTP 404 con `{status:"error",message:"Ruta no encontrada"}`. La raíz sin `uri` devuelve un error JSON sin fijar 404. Varias validaciones devuelven HTTP 200 con un indicador de fallo, y otras usan 401 o 500. Los consumidores deben comprobar tanto el HTTP como el cuerpo y admitir respuestas vacías en las rutas indicadas.
