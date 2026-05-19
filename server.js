const express = require('express');
const cors = require('cors');
const noteController = require('./controllers/noteController');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Rotas mapeadas diretamente para as funções do Controller
app.get('/api/notes', noteController.getNotes);
app.post('/api/notes', noteController.addNote);
app.put('/api/notes/:id', noteController.editNote);
app.delete('/api/notes/:id', noteController.removeNote);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});