# Proyectos del curso Front End — UVM

Repositorio de cinco proyectos organizados en carpetas independientes. Cada carpeta incluye sus archivos fuente y su propio `package.json`.

| Carpeta | Proyecto | Tecnologías principales |
| --- | --- | --- |
| Tema2 | Cheese & Deli | HTML, CSS, imágenes |
| Tema3 | Templates y componentes web | HTML, JavaScript, Custom Elements |
| Tema4 | Aplicación de notas | Node.js, Yargs, JSON, fs |
| Tema5 | Clima en tiempo real | Node.js, ExpressJS, WeatherStack, HTTP asíncrono |
| Tema6 | Soporte TI | Webpack, SASS, Chart.js, Lodash, CSV, JSON, Workbox y PWA |

## Ejecución

Los proyectos son independientes. Abre esta carpeta en Visual Studio Code y consulta el README de cada tema.

- Tema2: abre `Tema2/proyectofinal.html`.
- Tema3: abre `Tema3/template.html` y `Tema3/CustomElementsTemplates.html`.
- Tema4: entra en `Tema4`, ejecuta `npm install` y prueba `node app.js add --title="Compras" --body="Comprar leche"`, `node app.js list`, `node app.js read --title="Compras"` y `node app.js remove --title="Compras"`.
- Tema5: entra en `Tema5`, ejecuta `npm install`, copia `.env.example` como `.env`, agrega tu clave privada de WeatherStack, ejecuta `npm start` y abre http://localhost:3000.
- Tema6: entra en `Tema6`, ejecuta `npm install` y `npm start`, abre http://localhost:8080. Prueba también el modo sin conexión.

Para cambiar de tema, detén cualquier servidor activo con Ctrl+C y entra en la carpeta correspondiente.

## Control de versiones

El archivo `.gitignore` de la raíz evita versionar dependencias instaladas, compilaciones, archivos de entorno privados y datos generados de las notas. Los archivos `package.json` permiten reinstalar las dependencias; los `package-lock.json` conservan las versiones resueltas para los proyectos Node.js. Los dos ejercicios estáticos tienen manifiestos sin dependencias.

## Comprobaciones
- HTML de Cheese & Deli: se verificaron los recursos locales.
- Templates: se comprobó la lista y el registro de componentes; se corrigió la mayúscula del nombre de la etiqueta personalizada.
- Notas: se comprobaron los comandos de agregar, listar, leer y eliminar.
- Clima: se verificaron la carga y las respuestas de éxito y error con datos simulados localmente; una consulta meteorológica real requiere una clave privada válida de WeatherStack.
- Soporte TI: se compiló con Webpack y se probó la creación y persistencia de tickets sin conexión.

La estructura conserva los proyectos originales, con documentación, configuración de Git y una corrección puntual de compatibilidad en los templates.
