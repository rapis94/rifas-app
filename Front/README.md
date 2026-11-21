# Rifap — gestión de rifas

Frontend de `easy-rifas-manager` para consultar rifas y premios, administrar sorteos, registrar vendedores y gestionar ventas. Consume una API independiente.

## Instalación

Requisitos: Node.js compatible con Vite 8 (`^20.19.0 || >=22.12.0`), npm y acceso al backend.

```sh
npm ci
npm run dev
```

Abrir `http://localhost:10005` o la URL que indique Vite si el puerto está ocupado. En PowerShell, si se bloquea `npm.ps1`, usar `npm.cmd` en lugar de `npm`.

No se incluyen credenciales de prueba ni scripts para inicializar la base de datos.

## Configuración

La constante `server` de [src/network/api.js](src/network/api.js) define el backend: `https://api-rifapp.mew.uy`. Cambiarla para usar otro entorno; también se utiliza para construir las URLs de imágenes. Actualmente no se leen variables de entorno para configurar la API.

[vite.config.js](vite.config.js) configura desarrollo en `0.0.0.0:10005`, con los hosts permitidos `demovanilla.ddns.net`, `localhost` y `vanillasoftworks.com`. No hay proxy: el navegador llama directamente a la API, que debe permitir el origen y el encabezado `auth` mediante CORS.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Desarrollo con recarga de cambios. |
| `npm run build` | Genera archivos de producción en `dist/`. |
| `npm run preview` | Previsualiza la compilación localmente. |
| `npm run lint` | Ejecuta ESLint. |

No hay un script de pruebas automatizadas configurado.

## Uso y rutas

| Ruta | Función |
| --- | --- |
| `/` | Inicio de sesión y acceso como invitado. |
| `/dashboard/` | Rifas, disponibilidad y detalles de premios. |
| `/dashboard/rifas/add` | Crear una rifa. |
| `/dashboard/premios/list` | Consultar premios. |
| `/dashboard/premios/add` | Crear un premio. |
| `/dashboard/ventas/ver` | Filtrar, confirmar y cancelar ventas. |
| `/dashboard/vendedores/add` | Registrar un vendedor. |
| `/dashboard/vendedores/list` | Filtrar vendedores y compartir enlaces. |

Para comenzar, iniciar sesión o ingresar como invitado. Desde **Premios**, consultar el catálogo; los controles de alta y edición del listado aparecen para `tipoUsuario == 1`. Crear una rifa con nombre, fecha del sorteo, cantidad de números, premio y precio. La edición se abre desde el lápiz de la tarjeta; cambiar la cantidad de números solicita confirmación.

En **Nuevo Vendedor**, ingresar nombre, identificador del enlace y celular. El identificador se normaliza a minúsculas, sin tildes y con guiones en lugar de espacios. En **Ver Vendedores**, filtrar por búsqueda o rifa y compartir mediante WhatsApp. En **Ver Ventas**, filtrar por fechas, cliente, vendedor y estado, y confirmar o cancelar ventas pendientes.

El menú muestra ventas y vendedores para `tipoUsuario` 1 o 2. El botón **Nueva Rifa** aparece para usuarios con `tipoUsuario` verdadero. Las condiciones visuales no sustituyen los permisos del backend. **Comprar números** todavía no tiene una acción implementada.

## Tecnologías y estructura

React 19, React Router 7, Vite 8 y Tailwind CSS 4, con Lucide para iconos y SweetAlert2 para avisos. Framer Motion también está declarado como dependencia.

```text
src/
  main.jsx             # Montaje de React y StrictMode
  App.jsx              # Router y proveedor de sesión
  Pages/               # Login, panel, ventas y vendedores
  components/
    Articulo/          # Premios y galería; conserva el nombre heredado
    Rifa/              # Formularios y tarjetas de rifas
    Vendedor/          # Formulario de vendedor
    formElements/      # Controles reutilizables
    layout/            # Navegación, modales y contenedores
    system/            # Datos, paginación e imágenes
  context/             # Contextos de React
  hooks/               # Hooks y utilidades de fechas y formato
  network/api.js       # Cliente HTTP
  assets/              # Imágenes importadas
  index.css            # Tailwind y estilos globales
  App.css              # Animaciones, buscadores y galerías
```

Más información: [arquitectura y mantenimiento](docs/arquitectura.md) y [API consumida](docs/api.md).

## Despliegue

Ejecutar `npm run build` y publicar el contenido de `dist/` en un servidor estático. Se usa `BrowserRouter`: configurar una reescritura a `index.html` para las rutas de la aplicación, de modo que recargar `/dashboard/ventas/ver` no devuelva 404. La configuración actual utiliza la raíz del dominio.

La API y sus imágenes deben estar accesibles desde el navegador. Los enlaces compartidos de vendedores apuntan a `https://ligatotal.mew.uy/<link_name>` en `VerVendedores.jsx`; revisar ese dominio al cambiar de entorno.

## Verificación

Comprobado el 19 de octubre de 2026 sobre el código local:

- `npm.cmd run build`: correcto.
- `npm.cmd run lint`: 154 incidencias existentes, con 129 errores y 25 advertencias.
- No se realizaron operaciones contra la API ni pruebas funcionales con credenciales.

Ver las [limitaciones actuales](docs/arquitectura.md#limitaciones-actuales).
