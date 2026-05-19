// Banco de dados em memória
let notes = [];

const getAllNotes = () => {
    return notes;
};

const createNote = (noteData) => {
    notes.unshift(noteData);
    return notes;
};

const updateNote = (id, updatedData) => {
    notes = notes.map(note => note.id === id ? { ...note, ...updatedData } : note);
    return notes;
};

const deleteNote = (id) => {
    notes = notes.filter(note => note.id !== id);
    return notes;
};

module.exports = {
    getAllNotes,
    createNote,
    updateNote,
    deleteNote
};