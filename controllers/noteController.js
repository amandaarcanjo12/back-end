const noteService = require('../services/noteService');

const getNotes = (req, res) => {
    const notes = noteService.getAllNotes();
    res.json(notes);
};

const addNote = (req, res) => {
    const notes = noteService.createNote(req.body);
    res.status(201).json(notes);
};

const editNote = (req, res) => {
    const { id } = req.params;
    const notes = noteService.updateNote(id, req.body);
    res.json(notes);
};

const removeNote = (req, res) => {
    const { id } = req.params;
    const notes = noteService.deleteNote(id);
    res.json(notes);
};

module.exports = {
    getNotes,
    addNote,
    editNote,
    removeNote
};