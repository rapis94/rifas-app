# API consumida por el frontend

[Volver al README](../README.md)

Referencia basada en las llamadas observadas en el código. No es una especificación completa del backend ni una verificación de disponibilidad.

## Cliente HTTP

`src/network/api.js` exporta `server` y una instancia compartida con `get(path)`, `post(path, body = {})` y `setBranch(branch)`.

La base actual es `https://api-rifapp.mew.uy`. Las rutas que empiezan por `http` se usan directamente; las demás se concatenan con la base. GET y POST envían `Content-Type: application/json` y `auth` con `localStorage.token` o una cadena vacía, sin añadir `Bearer`. Si la sucursal es verdadera, se agrega `idSucursal` a la consulta. POST serializa el cuerpo como JSON.

Se lee la respuesta como texto y se intenta interpretar JSON según el tipo de contenido o si comienza por `{` o `[`. Si falla, se conserva el texto.

```js
// Respuesta HTTP, incluidos estados de error:
{ ok: true /* o false */, status: 200, response, data }

// Excepción o error de red:
{ ok: false, error }
```

El cliente no lanza automáticamente excepciones por errores HTTP. Validar `ok` y la forma de `data` antes de utilizar los resultados.

## Endpoints principales

Todas las operaciones de esta tabla usan POST.

| Ruta | Cuerpo / expectativa del consumidor |
| --- | --- |
| `/public/login` | `{ email, pass }`; espera `data.sesion.token` y `data.sesion.usuario`. HTTP 401 indica credenciales incorrectas. |
| `/admin/auth/tokenDecode` | `{}`; devuelve el usuario en `data`, con `tipoUsuario` e `idSucursal`. |
| `/public/data/cargar-rifas` | Filtros, por defecto `{ desde: '', hasta: '' }`; espera un arreglo en `data`. |
| `/admin/rifas/add` | Estado del formulario de rifa; comprueba `data.exito`. |
| `/admin/rifas/update` | Estado de la rifa editada, incluido identificador; comprueba `data.exito`. |
| `/public/data/cargar-premios` | Filtros del catálogo. |
| `/public/data/cargar-premio` | `{ id: rifa.idPremio }`; espera `data.exito` y `data.articulo`. |
| `/admin/premio/load` | `{ id }`; el formulario espera `data.exito` y `data.articulo`. |
| `/admin/premio/add` | Formulario y archivos procesados; comprueba `data.exito`. |
| `/admin/premio/update` | Premio editado, con `removedFotos` cuando corresponde; comprueba `data.exito`. |
| `/admin/ventas/cargar-ventas` | Filtros `desde`, `hasta`, `estado`, `vendedor` y `cliente` cuando se completa; espera un arreglo en `data`. |
| `/admin/ventas/confirmar` | `{ id }`. |
| `/admin/ventas/cancelar` | `{ id }`. |
| `/admin/vendedores/list` | Búsqueda `search` y filtro `rifa` cuando se selecciona; espera un arreglo en `data`. |
| `/admin/vendedores/add` | `{ Nombre, link_name, telefono }`; comprueba `data.exito`. |
| `/admin/vendedores/update` | Estado del vendedor con identificador; comprueba `data.exito`. |

## Campos y convenciones

El usuario utiliza campos como `id`, `Nombre`, `email`, `tipoUsuario` e `idSucursal`.

El formulario de rifa usa `Nombre`, `fecha_sorteo`, `numeros`, `precio`, `idPremio` y el objeto seleccionado `premio`. Las tarjetas también leen `vendidos`, `disponibles`, `descr`, `premioName` y `fotos`. En ellas, `fotos` puede ser un arreglo o una cadena JSON que se convierte con `JSON.parse`.

El premio utiliza `Nombre`, `descr` y `fotos`. Los registros de imagen procesados incluyen `base64`, `name`, `width`, `height`, `type` y `size`. El detalle devuelve el premio bajo la clave `articulo`; la galería trata como vídeos las entradas cuyo `name` contiene `http`.

Ventas distingue `pendiente` y `cancelado`; los demás estados se presentan como confirmados en la columna de acciones. La pantalla asocia ventas con rifas mediante `idRifa` y espera `numeros`, cuando existe, como cadena separada por comas.

El listado de vendedores lee `Nombre`, `Telefono`, `link_name` y `Ventas`. Observar la diferencia entre `telefono` enviado y `Telefono` leído. Compartir abre WhatsApp con el enlace `https://ligatotal.mew.uy/<link_name>`.

Existen otras llamadas en componentes auxiliares de usuarios, clientes, compras, categorías, propiedades, unidades e historial de stock. No tienen rutas propias en el panel actual; revisar sus contratos e importaciones antes de reutilizarlos.
