# Arquitectura y modelo de datos

## Organización

```text
index.php                 Entrada HTTP y carga de dependencias
.htaccess                 Reescritura de URL y handler PHP de cPanel
core/
  config-example.php      Plantilla de configuración MySQL y secretos
  config.php              Configuración local
  core.php                CORS, JSON, JWT y clase NAVEGADOR
  backbone.php            Acceso SQL, contraseñas e imágenes
  mail_sender.php         Envío SMTP mediante PHPMailer
  jwt/                    Implementación incorporada de Firebase JWT
routes/
  public/                 Login, consultas, compra y confirmación de pago
  admin/                  Gestión de rifas, premios, ventas y usuarios
fotos/
  premios/                Imágenes WebP de premios
  profiles/               Imágenes WebP de usuarios
mailTemplates/            Plantillas HTML disponibles
vendor/                   Autoloader y dependencias distribuidas
errores                   Registro de errores de varias rutas
```

El directorio `visitas/` también está presente; no se encontró uso desde los archivos PHP revisados. Los archivos `save-statics.php`, `save-statics-prop.php` y `cargar-sucursales.php` mencionados en el contexto del IDE no están en esta copia del proyecto.

## Ciclo de una solicitud

1. Apache deja pasar archivos y directorios existentes; las otras URL se reescriben a `index.php?uri=...` conservando el query string.
2. `index.php` carga el autoloader, correo, configuración, núcleo y utilidades.
3. `core/core.php` define CORS, resuelve `OPTIONS` y decodifica el JSON de solicitudes `POST` en `$_POST`.
4. `NAVEGADOR::navegar()` verifica el JWT cuando corresponde y expone sus datos en `$usuario`.
5. El router incluye `routes/{uri}.php` si existe. Cada archivo ejecuta directamente consultas y escribe su respuesta.

No hay controladores, repositorios, middleware por permisos ni serializador común. La exención de autenticación se basa en que la URI contenga `login`, `polling`, `public` o `fotos`, no en un registro explícito de rutas públicas.

## Acceso a datos y utilidades

- `getConnection()`: abre MySQL con `mysqli`, usa `utf8mb4` y lanza una excepción si falla la conexión.
- `execQuery($query, $params, $debug)`: abre una conexión por llamada y prepara SQL. Devuelve una lista de objetos o `false` en consultas; en escrituras devuelve ID insertado, filas afectadas o `false` si no hubo cambios. El modo debug imprime SQL y puede alterar la respuesta HTTP.
- `execTransaction($queries)`: ejecuta una lista de elementos `query`/`params` en una única conexión con commit o rollback.
- `hash_password()`: calcula SHA-256 de `SALT` concatenado con la contraseña.
- `processBase64Imgs()`: guarda imágenes cuyo prefijo sea `data:image/webp;base64,` y devuelve el nombre generado.
- `enviarMail()`: devuelve `['success'=>true]` o `['success'=>false,'error'=>...]`; configura SMTP dentro de la función.

`Conectar()` conserva una forma anterior de conexión con charset `utf8`. Hay otras utilidades para fechas, cadenas, placeholders SQL y detección del navegador.

## Entidades

La siguiente tabla se infiere de las consultas del código. No es un esquema SQL validado: no se dispone de DDL, migraciones, claves foráneas ni valores predeterminados.

| Tabla | Campos observados | Relación lógica |
| --- | --- | --- |
| `usuario` | `id`, `Nombre`, `fullNombre`, `telefono`, `email`, `password`, `tipoUsuario`, `activo`, `profPic` | Usuario administrativo; `tipoUsuario == 1` tiene tratamiento de administrador en algunas rutas. |
| `premio` | `id`, `Nombre`, `descr`, `fotos`, `estado` | Premio asociado a una rifa; `fotos` contiene JSON con nombres de archivo. |
| `rifapp` | `id`, `Nombre`, `fecha_sorteo`, `numeros`, `precio`, `idPremio`, `descr`, `estado`, `idUsuario` | Vincula premio y propietario; el alta no asigna explícitamente `idUsuario`. |
| `numero` | `id`, `idRifa`, `numero`, `estado`, `mensaje`, `idVenta` | Cada número pertenece a una rifa y puede vincularse a una venta. |
| `venta` | `id`, `Nombre`, `Telefono`, `Telefono2`, `idVendedor`, `fecha`, `estado` | Datos del comprador; sus números se obtienen desde `numero.idVenta`. |
| `vendedor` | `id`, `Nombre`, `link_name`, `telefono` | Alias público para atribuir ventas. |
| `departamento` | Consulta `SELECT *`; campos no determinados | Catálogo geográfico. |
| `unidad` | `Nombre`, `simbolo`, `idSucursal` | Catálogo heredado por sucursal. |
| `articulo` | `id`, `estado`, `idSucursal` | Referencia heredada desde `/admin/premio/estado`. |
| `foto_prop` | Inserción posicional de ID, nombre y referencia | Rama heredada de fotos con URL en el alta de premios. |

## Flujo de una rifa y su venta

1. Se crea un premio y se guardan sus imágenes WebP.
2. Se crea una rifa vinculada al premio. Se insertan los números `0..N-1` mediante otra llamada SQL; ambas operaciones no están dentro de una misma transacción.
3. El cliente consulta rifas y números paginados.
4. La compra inserta una venta y vincula los números elegidos, marcándolos `comprado`, dentro de una transacción. El estado inicial de la venta depende de la base de datos porque el INSERT no lo especifica.
5. Después del commit se intenta enviar el aviso SMTP. Un fallo comunicado por `enviarMail()` no revierte la venta.
6. La confirmación administrativa cambia la venta a `confirmado`. La confirmación pública con `status=approved` también establece sus números como `comprado`.
7. La cancelación administrativa cambia la venta a `cancelado` y sus números a `disponible`, conservando la asociación anterior. Son dos consultas independientes.

Los estados de premio usados en filtros son `activo`, `inactivo`, `eliminado`; la baja lógica de rifa usa `eliminada`. Los estados escritos para números son `comprado` y `disponible`; para ventas, `confirmado` y `cancelado`. No se debe inferir ningún otro estado inicial sin inspeccionar el esquema real.
