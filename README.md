# Sistema de Gestión de Bodega e Inventario (SGBI)

Aplicación web responsiva desarrollada como proyecto académico para la gestión integral de bodega e inventario, permitiendo el control de existencias, ubicaciones físicas, ingresos, salidas, despachos, mermas, devoluciones y estadísticas operativas con segregación de roles.

## Estructura del Proyecto
- `index.html`: Estructura principal de la aplicación y vistas por módulo.
- `styles.css`: Hoja de estilos responsiva con soporte para tema claro y oscuro.
- `app.js`: Lógica de negocio, control de acceso por perfil y persistencia local.
- `README.md`: Documentación técnica, guía de ejecución y credenciales de prueba.

## Perfiles y Credenciales de Acceso
El sistema implementa control de acceso basado en 3 perfiles con permisos diferenciados:

| Perfil | Usuario | Contraseña | Alcance Funcional |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` | `Admin2026!` | Acceso total a todos los módulos, respaldo de datos y administración del sistema. |
| **Jefe de Bodega** | `jefe_bodega` | `Jefe2026!` | Gestión de productos, ubicaciones, proveedores, personal, movimientos, despachos, mermas, devoluciones y estadísticas. |
| **Encargado de Bodega** | `encargado_bodega` | `Bodega2026!` | Registro de empresas de transporte, consulta de ubicación física y consulta de stock disponible. |

## Ejecución
1. Descargar o clonar el repositorio.
2. Abrir `index.html` directamente en un navegador web moderno o desplegar mediante GitHub Pages.
3. Iniciar sesión utilizando cualquiera de las credenciales indicadas en la tabla superior.
