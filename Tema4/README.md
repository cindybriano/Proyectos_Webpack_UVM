# Práctica 3: Aplicación de notas con Node.js

Aplicación de línea de comandos para agregar, eliminar y consultar notas.
Utiliza `yargs@17.2.1` para procesar argumentos y el módulo `fs` de Node.js para guardar los datos en `notes.json`.

## Requisitos
- Node.js y npm instalados.

## Instalación
Abre la carpeta `Tema4` en Visual Studio Code y ejecuta en la terminal:

```powershell
npm install
```

## Comandos de ejemplo

```powershell
node app.js add --title="Compras" --body="Comprar leche y pan"
node app.js list
node app.js read --title="Compras"
node app.js remove --title="Compras"
```

`notes.json` se crea automáticamente cuando agregas la primera nota. Las notas permanecen guardadas al cerrar la aplicación.

## Archivos
- `app.js`: define los comandos y opciones con Yargs.
- `notes.js`: agrega, elimina, lista, consulta y guarda notas en JSON.
- `package.json`: dependencias y configuración del proyecto.
- `notes.json`: almacenamiento local, creado al agregar una nota.

## Entrega
Sube esta carpeta al repositorio público de GitHub y comparte el enlace con el profesor.

Para proteger los datos de las notas, el archivo generado `notes.json` se excluye del repositorio.
