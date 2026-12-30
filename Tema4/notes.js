const fs = require('fs');
const path = require('path');

const notesPath = path.join(__dirname, 'notes.json');

const loadNotes = () => {
  try {
    const data = fs.readFileSync(notesPath, 'utf8');
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) throw new Error('El archivo de notas no contiene una lista valida.');
    return parsed;
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw new Error('No se pudo leer notes.json: ' + error.message);
  }
};

const saveNotes = (notes) => {
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2) + '\n', 'utf8');
};

const addNote = (title, body) => {
  const notes = loadNotes();
  if (notes.some((note) => note.title === title)) {
    console.log('Ya existe una nota con ese titulo.');
    return;
  }
  notes.push({ title, body });
  saveNotes(notes);
  console.log('Nota agregada: ' + title);
};

const removeNote = (title) => {
  const notes = loadNotes();
  const filtered = notes.filter((note) => note.title !== title);
  if (filtered.length === notes.length) {
    console.log('No se encontro una nota con ese titulo.');
    return;
  }
  saveNotes(filtered);
  console.log('Nota eliminada: ' + title);
};

const listNotes = () => {
  const notes = loadNotes();
  if (!notes.length) {
    console.log('No hay notas guardadas.');
    return;
  }
  console.log('Notas guardadas:');
  notes.forEach((note, index) => console.log(`${index + 1}. ${note.title}`));
};

const readNote = (title) => {
  const note = loadNotes().find((item) => item.title === title);
  if (!note) {
    console.log('No se encontro una nota con ese titulo.');
    return;
  }
  console.log('Titulo: ' + note.title);
  console.log('Contenido: ' + note.body);
};

module.exports = { addNote, removeNote, listNotes, readNote };
