# Operación y mantenimiento

## Configuración

`core/config.php` debe definir `secret`, `SALT` y `Config()`. La configuración se lee directamente desde PHP: no hay un cargador de `.env`.

```php
<?php
define('secret', 'SECRETO_JWT_PROPIO_DEL_ENTORNO');
define('SALT', 'SALT_PROPIO_DEL_ENTORNO');

function Config()
{
    return ['SERVIDOR_MYSQL', 'USUARIO_MYSQL', 'CLAVE_MYSQL', 'BASE_DE_DATOS'];
}
```

Cambiar `secret` invalida los JWT existentes. Cambiar `SALT` rompe la comparación con los hashes de contraseñas existentes si no se realiza una migración. Los valores de `config-example.php` son ejemplos, no secretos apropiados para un despliegue.

El SMTP, puerto, cifrado, credenciales y remitente se configuran en `core/mail_sender.php`. El destinatario de los avisos de compra se configura en `routes/public/data/comprar-numero.php`. El cuerpo del aviso se genera en esa misma ruta; no utiliza las plantillas de `mailTemplates/`.

La zona horaria del código es `America/Argentina/Buenos_Aires`, definida en `core/backbone.php`. Afecta los timestamps de ventas, registros y filtros por defecto. Coordinar los datos de MySQL y el cliente con esa configuración.

## Despliegue y respaldos

Conservar juntos el código, `vendor/`, la configuración local y el contenido de `fotos/`. Se necesita además un respaldo de MySQL: las imágenes se referencian por nombre desde la base de datos. Restaurar solamente uno de los dos puede producir imágenes ausentes o archivos sin referencias.

Verificar que Apache procese las reglas de reescritura y utilice un runtime PHP compatible. Las rutas asumen que el directorio de trabajo es la raíz del proyecto. Si se instala bajo un subdirectorio, revisar `RewriteBase` y el prefijo de las URL.

Crear previamente `fotos/premios/` y `fotos/profiles/`: varias rutas usan `realpath()` antes de escribir, por lo que no basta con confiar en que crearán el directorio si falta. Ajustar permisos al usuario del proceso PHP, sin necesitar permisos globales de escritura.

## Verificación

No se encontró una suite automatizada. Para revisar sintaxis sin ejecutar rutas ni conectarse a servicios:

```bash
find core routes -name '*.php' -exec php -l {} \;
php -l index.php
```

En una base de pruebas, comprobar el inicio de sesión, el rechazo de una ruta administrativa sin token, una consulta de rifas y una ruta inexistente. Para validar el flujo completo, crear premio y rifa de prueba, comprar un número, confirmar y cancelar la venta, observando tanto las respuestas como los cambios en `venta` y `numero`. El alta de rifa y la compra producen escrituras; la compra también intenta enviar correo.

## Diagnóstico

| Síntoma | Comprobaciones |
| --- | --- |
| Todas las URL amigables devuelven 404 del servidor | `mod_rewrite`, `AllowOverride`, raíz del virtual host y `.htaccess`; comparar con `index.php?uri=public/data/cargar-rifas`. |
| HTTP 401 en rutas administrativas | Cabecera `auth`, token íntegro y vigente, mismo `secret` que emitió el JWT; `tokenVerification` exige tipo 1. |
| Error de conexión o HTTP 500 en consultas | Extensión `mysqli`, credenciales, acceso a MySQL y esquema importado. |
| Error al obtener resultados SQL | Disponibilidad de `mysqlnd` y `mysqli_stmt::get_result()`. |
| Premios vacíos | Enviar `activos:true` u otras banderas: por defecto se excluyen los tres estados conocidos. |
| Fotos con `missing:true` | Archivo referenciado ausente en `fotos/premios/` o `fotos/profiles/`; revisar el respaldo conjunto. |
| Venta creada sin correo | Revisar SMTP y conectividad; el resultado del correo no se devuelve al cliente ni se registra explícitamente en la compra. |
| JSON mezclado con advertencias o HTML | `display_errors` está activo y algunas rutas imprimen depuración; revisar registros de PHP y `errores`. |

Varias rutas escriben excepciones en el archivo raíz `errores`; la confirmación pública de pago usa `error_log()`, cuyo destino depende del servidor PHP. No se implementa rotación del registro en el proyecto.

## Limitaciones observadas

Estos puntos describen el código actual y deben considerarse al mantener o integrar la API:

- La compra sobrescribe números sin condición de disponibilidad ni bloqueo específico. La transacción no impide por sí sola que compras concurrentes reasignen un número.
- La confirmación pública de pago confía en `status` y `external_reference` recibidos. No valida firma, identidad del proveedor, importe ni estado mediante una consulta externa.
- El router aplica autenticación por coincidencias de texto en la URI. No normaliza ni valida explícitamente los segmentos antes de construir la ruta del archivo; tampoco hay una política general de permisos por rol.
- El login admite cualquier contraseña cuando el campo `usuario.password` está vacío. Las contraseñas con valor se verifican mediante SHA-256 con SALT global.
- SMTP tiene credenciales incrustadas en el código. Externalizarlas y rotarlas requiere una tarea de configuración independiente; esta documentación no las reproduce.
- Las consultas `SELECT *` de usuarios pueden devolver hashes de contraseña. `cargaGenerica` interpola nombres de tabla y orden directamente en SQL.
- `usuario/list`, ciertas combinaciones de `usuario/load` y el manejo de errores de `ventas/cargar-ventas` tienen variables sin inicializar o fuera de contexto. En esta última ruta, el bloque `catch` intenta hacer rollback sobre `$conn` aunque la consulta usa `execQuery()`.
- `/admin/premio/estado` opera sobre `articulo`; el alta de premios con nombres que contienen `http` utiliza `foto_prop`. Su compatibilidad depende de tablas heredadas.
- Crear una rifa y generar sus números no es atómico; actualizar la cantidad declarada no modifica los números ya generados. Cancelar una venta tampoco es una transacción única.
- La respuesta de `get-rifas-venta` compara un objeto de conteo con el entero cero, por lo que la ausencia de números no produce el 404 esperado.
- La API habilita CORS global, muestra errores PHP y no fija una cabecera JSON de respuesta común. Las respuestas de éxito y error no tienen un contrato uniforme.
- La gestión de imágenes reemplaza listas y elimina archivos; no hay una transacción conjunta entre disco y base de datos.

No se corrigieron estas limitaciones como parte de la documentación.
