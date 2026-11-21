# Arquitectura y mantenimiento

[Volver al README](../README.md)

## Flujo principal

`main.jsx` monta `App` dentro de `StrictMode`. `App.jsx` instala `BrowserRouter` y `LoginContextProvider`. Distingue el login de `/dashboard/*`; `Pages/Dashboard.jsx` define las rutas internas y `AppWrapper` presenta la navegación y el contenido.

`Overview` carga rifas mediante `cargarRifas`, renderiza tarjetas `RifaBlock` y abre modales de edición o detalle de premio. `PremioSelect.jsx` contiene el catálogo y selector. La carpeta `Articulo` conserva su nombre aunque el flujo actual trabaja con premios.

## Sesión

El flujo activo utiliza `Pages/Login.jsx` y `context/LoginContext.jsx`:

1. Envía `{ email, pass }` a `/public/login`.
2. Guarda `sesion.token` en el estado y en `localStorage.token`, y asigna `sesion.usuario` al usuario actual.
3. Configura la sucursal del cliente HTTP con `idSucursal` y navega al panel.
4. Al cambiar la ubicación, el contexto intenta decodificar el token mediante `/admin/auth/tokenDecode` cuando corresponde.
5. Un resultado sin `tipoUsuario` verdadero limpia el almacenamiento y vuelve al login. Una respuesta HTTP fallida limpia el usuario del contexto y redirige cuando corresponde.

El invitado se representa en memoria con `id: 0` y `tipoUsuario: 0`; no obtiene un token nuevo y el contexto omite su decodificación. **Salir** ejecuta `localStorage.clear()` y navega a `/`, sin restablecer explícitamente todos los estados del contexto o la sucursal del cliente.

Los tipos 1 y 2 habilitan enlaces de ventas y vendedores. No hay un componente de protección por rol envolviendo las rutas internas; la API debe resolver los permisos efectivos.

## Datos y componentes compartidos

Las pantallas mantienen formularios, carga, filtros y resultados en estado local. `network/api.js` centraliza HTTP; `components/system/data.js` expone `cargarRifas`, que devuelve directamente `result.data`.

`useDataManager` filtra, ordena y pagina arreglos en memoria y devuelve `{ salida, total }`. `Pager` presenta sus controles. Los filtros enviados al backend son independientes de esta paginación local.

`hooks/useGetData.js`, pese a su nombre, contiene principalmente funciones de fechas, formato numérico y constantes de países y tipos.

`Premio.jsx` convierte imágenes a WebP con máximo de 1024 × 1024 y calidad 0.82. Envía datos de imagen en JSON con base64, nombre, dimensiones, tipo y tamaño; la edición también utiliza `removedFotos`. Las tarjetas construyen imágenes desde `server + '/fotos/premios/' + nombre`. El detalle muestra una galería con miniaturas e imágenes o vídeos.

`index.css` importa Tailwind y aplica transiciones globales. `App.css` define `entrarIzq`, `rotating`, listas de búsqueda y proporciones de galería.

## Extensión y comprobaciones

Para agregar una pantalla, registrar su componente en `Pages/Dashboard.jsx` y, cuando corresponda, añadir el enlace en `Navigation.jsx`. Reutilizar controles de `formElements` y `BaseModal`.

Para operaciones remotas, usar `network/api.js` y validar tanto `response.ok` como el contrato de `response.data`: un estado HTTP correcto no garantiza `data.exito`. Consultar [API](api.md).

Ejecutar `npm run build` y `npm run lint`. La compilación solo verifica el grafo de módulos usado; no demuestra que todos los archivos existentes o las operaciones remotas funcionen.

## Limitaciones actuales

- `RifaBlock` muestra **Comprar números** sin manejador de clic y el botón de edición sin condición de rol.
- Permanecen componentes de compras, clientes, usuarios, categorías, unidades y stock sin rutas propias en el panel actual. Su presencia no implica módulos completos accesibles.
- `VerVendedores.jsx` calcula recaudación como `Ventas * 100`, sin utilizar el precio de cada rifa.
- Confirmar y cancelar ventas inicia la petición sin esperar su resultado antes de recargar la lista.
- `DetallePremio.jsx` llama a `eliminarFoto` sin definición en ese archivo y tiene rutas de error que pueden mantener activa la carga.
- El login escribe el token en consola mediante un efecto.
- Hay errores y advertencias de ESLint existentes y no se configuraron pruebas automatizadas.

La documentación describe estos comportamientos sin modificar su implementación.
