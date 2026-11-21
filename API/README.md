# Rifapp — API

Backend PHP para publicar rifas y premios, comprar números y administrar ventas, vendedores y usuarios. Este directorio contiene la API y sus archivos de imágenes; no incluye una interfaz web.

## Documentación

- [Referencia de endpoints](docs/api.md): autenticación, parámetros, respuestas y ejemplos.
- [Arquitectura y datos](docs/arquitectura.md): organización, entidades y flujo de compra.
- [Operación y mantenimiento](docs/operacion.md): configuración, despliegue, diagnóstico y limitaciones actuales.

La documentación describe el código presente, sin consultar ni modificar la base de datos. No se incluyen credenciales reales.

## Requisitos

- PHP 8.2 como referencia del despliegue: `.htaccess` declara el handler de cPanel `ea-php82`.
- Extensiones `mysqli`, `mbstring` y OpenSSL; soporte `mysqlnd` para `mysqli_stmt::get_result()`.
- MySQL o MariaDB con el esquema existente de la aplicación.
- Apache con `mod_rewrite` y permisos para aplicar `.htaccess`.
- Dependencias presentes en `vendor/`: autoloader y PHPMailer. JWT está incorporado en `core/jwt/`.
- Conectividad SMTP si se utiliza el aviso de nueva venta.

No hay `composer.json` en la raíz, migraciones SQL ni suite de pruebas en esta copia. Por tanto, `composer install` no es un procedimiento de instalación reproducible para este proyecto.

## Puesta en marcha

1. Obtener del responsable del proyecto un respaldo del esquema y los datos necesarios e importarlo en una base de desarrollo. El código no permite reconstruir con certeza los índices, tipos y valores predeterminados.
2. Conservar `vendor/` y configurar Apache para servir este directorio. En servidores ajenos a cPanel, adaptar el handler PHP de `.htaccess` al entorno.
3. Crear `core/config.php` a partir de `core/config-example.php` si todavía no existe. Si ya existe, conservar la configuración local.
4. Configurar `Config()` para devolver, en orden, servidor, usuario, contraseña y nombre de base de datos. Definir `secret` y `SALT` con valores propios del entorno.
5. Revisar SMTP y remitente en `core/mail_sender.php`, y el destinatario del aviso en `routes/public/data/comprar-numero.php`.
6. Dar al proceso PHP escritura en `fotos/premios/`, `fotos/profiles/` y el archivo de registro `errores`. Los directorios de imágenes deben existir antes de utilizar las cargas.
7. Verificar una consulta de lectura contra una base de desarrollo:

```bash
curl -X POST 'http://localhost/public/data/cargar-rifas' \
  -H 'Content-Type: application/json' \
  -d '{}'
```

El ejemplo supone un virtual host con la raíz de este proyecto. También puede usarse `/index.php?uri=public/data/cargar-rifas` para comprobar el enrutamiento sin reescritura. El servidor integrado de PHP no interpreta `.htaccess`.

## Convenciones

Las URL omiten `.php`. Para enviar datos, usar `POST` con JSON; el núcleo convierte el cuerpo a `$_POST`. Las rutas protegidas reciben el JWT en la cabecera `auth`, sin prefijo `Bearer`. No hay un formato único de respuesta: algunas rutas devuelven objetos, otras listas, `false` o un cuerpo vacío. Consultar la referencia antes de integrar un cliente.

Los ejemplos de compra, confirmación, cancelación y altas modifican datos y deben ejecutarse en una base de pruebas.
