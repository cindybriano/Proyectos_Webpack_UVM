const yargs = require('yargs');
const notes = require('./notes');

yargs.version('1.1.0');

yargs.command({
  command: 'add',
  describe: 'Agregar una nueva nota',
  builder: {
    title: { describe: 'Titulo de la nota', demandOption: true, type: 'string' },
    body: { describe: 'Contenido de la nota', demandOption: true, type: 'string' }
  },
  handler(argv) { notes.addNote(argv.title, argv.body); }
});

yargs.command({
  command: 'remove',
  describe: 'Eliminar una nota por titulo',
  builder: { title: { describe: 'Titulo de la nota', demandOption: true, type: 'string' } },
  handler(argv) { notes.removeNote(argv.title); }
});

yargs.command({
  command: 'list',
  describe: 'Consultar todas las notas',
  handler() { notes.listNotes(); }
});

yargs.command({
  command: 'read',
  describe: 'Consultar una nota por titulo',
  builder: { title: { describe: 'Titulo de la nota', demandOption: true, type: 'string' } },
  handler(argv) { notes.readNote(argv.title); }
});

yargs.demandCommand(1, 'Debes indicar un comando: add, remove, list o read').strict().help().parse();
