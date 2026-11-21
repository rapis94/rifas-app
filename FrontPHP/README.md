# Liga Total Femenina

Sitio de venta de números de rifa para apoyar a la Liga Total Femenina. Permite consultar números, buscar y seleccionar varios, registrar los datos del comprador y pagar por Mercado Pago o solicitar ayuda por WhatsApp.

La documentación describe el código incluido en este directorio. El servidor de rifas y sus reglas de negocio pertenecen a un servicio externo y no están incluidos.

## Tecnologías y requisitos

- PHP con sesiones, JSON y extensión cURL. El repositorio no especifica una versión mínima; usar una versión de PHP mantenida y comprobar su compatibilidad.
- Apache con `mod_rewrite` y permiso para aplicar `.htaccess` (`AllowOverride FileInfo` o equivalente).
- Navegador con JavaScript, Fetch API y acceso a los recursos externos.
- Acceso HTTPS desde PHP a la API de rifas y Mercado Pago.
- Acceso desde el navegador a la API de rifas, que debe permitir el origen del sitio mediante CORS.

No hay manifiestos de Composer o npm, proceso de compilación, base de datos local ni suite de pruebas en este repositorio. Las bibliotecas del navegador se cargan por CDN: Tailwind CSS, Font Awesome 6.7.2, SweetAlert2 11, Socket.IO 4.8.1 y Google Fonts (Montserrat). Socket.IO se incluye, pero no se observa una conexión a sockets en los scripts locales.

## Estructura

```text
.
├── .htaccess              # Reescritura de rutas a index.php
├── index.php              # Sesión, configuración, rutas y composición HTML
├── assets/                # Fotos y logotipo
├── css/main.css           # Estilos del carrusel y del formulario modal
├── js/
│   ├── action.js          # Registro de compra, ayuda y pago online
│   ├── numeros.js         # Consulta, búsqueda, paginación y selección
│   ├── carousel.js        # Carruseles con avance automático
│   └── tailwind.js        # Colores y fondo de Tailwind
├── partial/
│   ├── head.php           # Metadatos y dependencias visuales
│   ├── header.php         # Portada y carrusel
│   ├── modal.php          # Formulario de compra
│   └── footer.php         # Scripts y vendedor de la sesión
├── php/
│   ├── RestoData.php      # Configuración y cliente HTTP de la API
│   ├── pagarOnline.php   # Creación de preferencia de Mercado Pago
│   └── confirmar.php     # Recepción de notificaciones de pago
└── views/
    ├── front.php          # Campaña, premio y listado de números
    ├── gracias.php        # Mensaje de regreso tras el pago
    └── error.php          # Mensaje de error y enlace al inicio
```

## Configuración

Actualmente los valores se editan directamente en el código; no existe carga de `.env` ni de variables de entorno.

| Valor | Ubicación | Uso actual |
| --- | --- | --- |
| `SERVER_API` | `php/RestoData.php` | `https://api-rifapp.mew.uy`, peticiones PHP |
| `server` | `js/numeros.js` | Misma API para las peticiones del navegador |
| `DOMAIN` | `php/RestoData.php` | `https://ligatotal.mew.uy`, imagen de metadatos |
| `ANUNCIANTE`, `DESCRIPCION` | `php/RestoData.php` | Título y descripción de la campaña |
| `FOTO_PROFILE` | `php/RestoData.php` | Declarada, sin uso observado en las vistas |
| ID de rifa | `views/front.php`, `js/numeros.js` | `6`; debe coincidir en ambos archivos |
| Precio por número | `js/action.js`, `php/pagarOnline.php` | `100` pesos uruguayos; total visual y cobro |
| URLs de retorno y notificación | `php/pagarOnline.php` | Dominio público escrito directamente en el cuerpo de la preferencia |
| Token de Mercado Pago | `php/pagarOnline.php`, `php/confirmar.php` | Credencial duplicada; no se reproduce aquí |
| WhatsApp de asistencia | `js/action.js` | Destino del enlace `wa.me` |
| Zona horaria | `php/RestoData.php` | `America/Argentina/Buenos_Aires` |
| Colores y fondo | `js/tailwind.js`, `css/main.css` | Identidad visual |

Al incluir `RestoData.php`, se realiza inmediatamente un POST a `/public/cargarDatos`. Cada propiedad devuelta se define como constante si todavía no existe. Los valores definidos previamente en ese archivo tienen prioridad.

Cambiar `DOMAIN` no actualiza las URLs de Mercado Pago. Cambiar `SERVER_API` tampoco actualiza `server` en JavaScript.

## Instalación y ejecución

1. Copiar el proyecto a un directorio servido por Apache con PHP.
2. Configurar ese directorio como `DocumentRoot`. El sitio usa rutas absolutas como `/js/…` y `/php/…`, por lo que se espera servirlo desde la raíz del dominio.
3. Habilitar `mod_rewrite` y la lectura de `.htaccess`. Los archivos y directorios existentes se sirven directamente; las demás rutas se envían a `index.php`.
4. Revisar todos los valores de la tabla anterior para el entorno de destino y comprobar que PHP tenga cURL y un almacenamiento de sesiones escribible.
5. Configurar HTTPS y un dominio accesible por Mercado Pago para las notificaciones.
6. Verificar la carga de la campaña y el listado de números antes de probar compras en un entorno de prueba.

Para una revisión local básica, con PHP CLI instalado:

```bash
php -m
php -S 127.0.0.1:8080
```

Abrir `http://127.0.0.1:8080/`. El servidor integrado no procesa `.htaccess`; la validación del enrutamiento de producción debe hacerse con Apache. Esta ejecución conserva las URLs y credenciales del código: las consultas siguen dependiendo de servicios externos y las acciones de compra pueden registrar ventas reales. Preparar un entorno de prueba antes de ejecutarlas.

## Rutas y atribución de vendedor

| Ruta | Comportamiento |
| --- | --- |
| `/` | Muestra la campaña y asigna una cadena vacía a `$_SESSION["vendedor"]` por el enrutamiento actual |
| `/{vendedor}` | Guarda ese único segmento en la sesión y muestra la campaña |
| `/gracias` | Muestra el mensaje de agradecimiento |
| `/error` | Muestra el mensaje de error de pago |
| `/php/pagarOnline.php` | Recibe JSON con `idVenta` y devuelve el enlace de pago |
| `/php/confirmar.php` | Recibe la notificación JSON del pago |
| Rutas con varios segmentos sin archivo real | Responden con HTTP 404 |

`js/action.js` lee inicialmente el parámetro `?vendedor=…`, pero `partial/footer.php` sobrescribe ese valor con el vendedor de la sesión. El mecanismo efectivo de atribución es el segmento de URL; no conviene depender del parámetro de consulta.

## Flujo de compra y pago

1. `index.php` inicia la sesión y carga `RestoData.php`. La vista principal solicita la rifa y una consulta inicial de números.
2. `js/numeros.js` consulta el listado paginado. La selección se mantiene en memoria en `selected`; se pierde al recargar. Seleccionar un número no realiza una reserva en el servidor.
3. El comprador abre el modal. Nombre y teléfono son obligatorios en la validación del navegador; teléfono alternativo y mensaje son opcionales.
4. Ambas opciones de pago llaman primero a `/public/data/comprar-numero`. La API registra la operación y devuelve `idVenta`. El navegador vacía la selección y reinicia el formulario tras una respuesta exitosa.
5. Para asistencia, se abre WhatsApp con un mensaje genérico y se recarga la página. El mensaje no incluye el ID de venta.
6. Para pago online, el navegador envía `idVenta` a `php/pagarOnline.php`. PHP consulta la cantidad de números, calcula `cantidad × 100` y crea una preferencia de Mercado Pago en UYU con `external_reference = idVenta`.
7. El navegador se redirige a `init_point`. Los retornos configurados son `/gracias` para éxito, `/error` para fallo y `/` para pendiente, con retorno automático para pagos aprobados.
8. Mercado Pago notifica a `php/confirmar.php`. Si el JSON indica `type` o `topic` igual a `payment`, el script obtiene el ID desde `data.id` o `id`, consulta el pago en Mercado Pago y reenvía el objeto a `/public/data/confirmar-pago`.

La visita a `/gracias` solo muestra un mensaje: no verifica ni confirma el estado del pago. La confirmación depende del webhook y de la API externa. El webhook reenvía cualquier estado de pago consultado correctamente; las reglas para aprobar la venta deben residir en la API.

## Contratos de integración

Estas estructuras se deducen de los consumidores locales; no constituyen una especificación verificada del servidor externo. Todas las llamadas a la API de rifas usan POST con JSON.

| Endpoint de la API de rifas | Cuerpo enviado | Datos utilizados de la respuesta |
| --- | --- | --- |
| `/public/cargarDatos` | `[]` desde PHP | Objeto de configuración con propiedades convertibles en constantes |
| `/public/data/cargar-rifa` | `{"id":6}` | Array cuyo primer elemento tiene `fotos`, una cadena JSON con nombres de imágenes |
| `/public/data/cargar-numeros` | `{"id":6}` desde PHP; `{"id":6,"page":1,"search":""}` desde JS | En JS: `data` con `numero`, `estado`, `mensaje`; además `page` y `totalPages` |
| `/public/data/comprar-numero` | `idRifa`, `numeros`, `vendedor`, `datos` | `idVenta` para continuar; `mensaje` en errores |
| `/public/data/get-rifas-venta` | `{"idVenta":123}` | `cant`, cantidad usada para calcular el cobro |
| `/public/data/confirmar-pago` | Objeto completo de pago obtenido de Mercado Pago | La respuesta no se utiliza localmente |

Ejemplo de estructura enviada al registrar una compra (datos ficticios; no ejecutar contra producción):

```json
{
  "idRifa": 6,
  "numeros": [12, 34],
  "vendedor": "ejemplo",
  "datos": {
    "Nombre": "Persona de prueba",
    "tel1": "telefono-de-prueba",
    "tel2": "",
    "mensaje": "Mensaje opcional"
  }
}
```

`POST /php/pagarOnline.php` espera `{"idVenta":123}` y devuelve `{"init_point":"…"}`. Si falta `idVenta`, responde 400 con `mensaje`; si falla la conexión o la creación de la preferencia, responde 500 con `mensaje`.

Las llamadas directas a Mercado Pago son `POST https://api.mercadopago.com/checkout/preferences` y `GET https://api.mercadopago.com/v1/payments/{id}` con autorización Bearer. No se usa un SDK.

## Mantenimiento y limitaciones observadas

- Hay un token de Mercado Pago escrito en dos archivos. Para un despliegue nuevo, rotarlo y moverlo a una configuración privada fuera del código público. Este proyecto todavía no implementa esa carga de configuración.
- `RestoData.php` habilita la visualización de todos los errores. Revisar esta opción para producción y registrar los errores sin exponerlos al navegador.
- `request()` tiene un tiempo de espera de 15 segundos y responde 502 ante un error de transporte. Obtiene el estado HTTP, pero no lo valida; tampoco valida errores de decodificación JSON. Una respuesta inesperada puede romper las vistas o el cálculo del importe.
- Las llamadas directas a Mercado Pago no configuran un tiempo de espera explícito. El webhook carga la configuración externa antes de fijar HTTP 200; fijar ese estado no envía anticipadamente la respuesta mientras se ejecutan las consultas restantes.
- El webhook no valida firmas ni implementa deduplicación local. El tratamiento de notificaciones repetidas y la idempotencia de confirmación no pueden verificarse sin el código de la API.
- El contenido `numero.mensaje` se inserta mediante `innerHTML`, y el vendedor de la sesión se interpola en JavaScript sin codificación JSON. Revisar la codificación de estos datos antes de aceptar contenido no confiable. `parseText()` existe como utilidad, pero no se aplica a esos puntos.
- El pie incluye los scripts del listado también en `/gracias` y `/error`, donde faltan sus elementos DOM. Pueden producirse errores JavaScript en esas páginas.
- Una venta se registra antes de obtener el enlace de pago. Si falla la preferencia, no existe un mecanismo local de recuperación o cancelación; el comportamiento de reserva y liberación depende de la API.

## Verificación de cambios

Para validar sintaxis PHP sin ejecutar el sitio ni realizar llamadas HTTP:

```bash
find . -name '*.php' -type f -exec php -l {} \;
```

En un entorno de prueba, revisar manualmente:

1. Carga de portada, fotos del premio y números; búsqueda y paginación.
2. Selección y deselección, total del modal y campos obligatorios.
3. Atribución de vendedor al entrar por `/{vendedor}`.
4. Registro de venta y apertura de asistencia por WhatsApp.
5. Creación de preferencia, cantidad, moneda e importe usando credenciales de prueba.
6. Retornos de pago y recepción del webhook; comprobar el estado final en la API, sin inferirlo de la pantalla de agradecimiento.
7. Errores de conexión y respuestas inesperadas de los servicios externos.

No se debe usar una compra real como comprobación rutinaria del sitio.
