# Soporte TI — Webpack y PWA

Panel de gestión de tickets con búsqueda, filtros, creación, edición, resolución, eliminación, gráficas y exportación CSV.

## Inicio
Desde esta carpeta, con Node.js y npm:
```powershell
npm install
npm start
```
Abre http://localhost:8080.

Webpack empaqueta los archivos; SASS procesa los estilos; Chart.js, Lodash y Papa Parse gestionan gráficas, agrupación y CSV. La imagen, el catálogo JSON y los datos CSV se integran como activos.

## Prueba sin conexión
Espera a que se muestre «Aplicación lista para trabajar sin conexión». En Chrome, abre F12 > Network > Offline, recarga normalmente y registra un ticket. Vuelve a recargar y comprueba que persiste. Después selecciona No throttling.

Workbox genera el Service Worker. Los tickets se guardan localmente en el navegador; no existe sincronización entre dispositivos ni base de datos remota. La primera carga requiere el servidor local o un alojamiento HTTPS. Se incluyen seis tickets ficticios iniciales.
