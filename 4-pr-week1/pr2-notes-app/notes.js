// notes.js
const fs = require('fs');

function readNotes() {
  const data = fs.readFileSync('notes.json');
  return JSON.parse(data);
}

function addNote(note) {
  const notes = readNotes();
  notes.push(note);
  fs.writeFileSync('notes.json', JSON.stringify(notes, null, 2));
}

function deleteNote(title) {
  let notes = readNotes();
  notes = notes.filter(note => note.title !== title);
  fs.writeFileSync('notes.json', JSON.stringify(notes, null, 2));
}

// Example usage
addNote({ title: "First Note", content: "This is the content of the first note." });
console.log(readNotes());
deleteNote("First Note");
console.log(readNotes());
