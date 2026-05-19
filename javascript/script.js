const noteForm = document.getElementById('note-form');
        const noteTitle = document.getElementById('note-title');
        const noteContent = document.getElementById('note-content');
        const editIdInput = document.getElementById('edit-id');
        const formStatus = document.getElementById('form-status');
        const submitBtn = document.getElementById('submit-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const btnText = document.getElementById('btn-text');
        const btnIcon = document.getElementById('btn-icon');
        
        const notesGrid = document.getElementById('notes-grid');
        const emptyState = document.getElementById('empty-state');
        const noteCount = document.getElementById('note-count');
        const colorPicker = document.getElementById('color-picker');

        let selectedColor = 'bg-white';
        let notes = []; // Controlado remotamente pelo backend Express
        
        const API_URL = 'http://localhost:3000/api/notes';

        // Carrega as anotações vindas das camadas de Controllers/Services
        async function loadNotes() {
            try {
                const response = await fetch(API_URL);
                notes = await response.json();
                renderNotes();
            } catch (error) {
                console.error("Erro ao sincronizar com o servidor:", error);
            }
        }

        colorPicker.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                selectColor(e.target.getAttribute('data-color'));
            }
        });

        function selectColor(colorClass) {
            colorPicker.querySelectorAll('button').forEach(btn => {
                btn.classList.remove('border-indigo-600');
                btn.classList.add('border-gray-200');
            });
            const selectedBtn = colorPicker.querySelector(`button[data-color="${colorClass}"]`);
            if(selectedBtn) {
                selectedBtn.classList.remove('border-gray-200');
                selectedBtn.classList.add('border-indigo-600');
            }
            selectedColor = colorClass;
        }

        function updateUI() {
            renderNotes();
        }

        function renderNotes() {
            notesGrid.innerHTML = '';
            
            if (notes.length === 0) {
                emptyState.classList.remove('hidden');
                noteCount.textContent = '0 anotações';
                return;
            } else {
                emptyState.classList.add('hidden');
                noteCount.textContent = `${notes.length} ${notes.length === 1 ? 'anotação' : 'anotações'}`;
            }

            notes.forEach(note => {
                const noteElement = document.createElement('div');
                noteElement.className = `${note.color} p-6 rounded-xl shadow-sm border border-gray-200/60 flex flex-col justify-between group hover:shadow-md transition relative`;
                
                noteElement.innerHTML = `
                    <div>
                        <h3 class="font-bold text-gray-900 mb-2 text-base leading-snug">${note.title}</h3>
                        <p class="text-gray-600 text-sm whitespace-pre-line leading-relaxed mb-4">${note.content}</p>
                    </div>
                    <div class="flex justify-between items-center text-xs text-gray-400 mt-2">
                        <span>${note.date} ${note.edited ? '(editado)' : ''}</span>
                        <div class="space-x-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition">
                            <button 
                                onclick="startEdit('${note.id}')" 
                                class="text-gray-400 hover:text-indigo-600 p-1 rounded transition"
                                title="Editar nota"
                            >
                                <i class="fa-regular fa-pen-to-square text-sm"></i>
                            </button>
                            <button 
                                onclick="deleteNote('${note.id}')" 
                                class="text-gray-400 hover:text-red-500 p-1 rounded transition"
                                title="Excluir nota"
                            >
                                <i class="fa-regular fa-trash-can text-sm"></i>
                            </button>
                        </div>
                    </div>
                `;
                notesGrid.appendChild(noteElement);
            });
        }

        noteForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const id = editIdInput.value;
            const date = new Date();
            const formattedDate = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });

            try {
                if (id) {
                    const updatedNote = {
                        title: noteTitle.value,
                        content: noteContent.value,
                        color: selectedColor,
                        date: formattedDate,
                        edited: true
                    };

                    const response = await fetch(`${API_URL}/${id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(updatedNote)
                    });
                    notes = await response.json();
                } else {
                    const newNote = {
                        id: Date.now().toString(),
                        title: noteTitle.value,
                        content: noteContent.value,
                        color: selectedColor,
                        date: formattedDate,
                        edited: false
                    };

                    const response = await fetch(API_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(newNote)
                    });
                    notes = await response.json();
                }

                updateUI();
                resetForm();
            } catch (error) {
                console.error("Falha ao salvar via Controller/Service:", error);
            }
        });

        window.startEdit = function(id) {
            const note = notes.find(n => n.id === id);
            if (!note) return;

            editIdInput.value = note.id;
            noteTitle.value = note.title;
            noteContent.value = note.content;
            selectColor(note.color);

            formStatus.classList.remove('hidden');
            cancelBtn.classList.remove('hidden');
            btnText.textContent = 'Salvar';
            btnIcon.className = 'fa-solid fa-check text-xs';
            submitBtn.className = "bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg text-sm shadow-sm transition flex items-center space-x-1";
            
            noteTitle.focus();
        };

        window.deleteNote = async function(id) {
            if(editIdInput.value === id) resetForm(); 
            
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                notes = await response.json();
                updateUI();
            } catch (error) {
                console.error("Falha ao excluir via Controller/Service:", error);
            }
        };

        cancelBtn.addEventListener('click', resetForm);

        function resetForm() {
            noteForm.reset();
            editIdInput.value = '';
            formStatus.classList.add('hidden');
            cancelBtn.classList.add('hidden');
            btnText.textContent = 'Adicionar';
            btnIcon.className = 'fa-solid fa-plus text-xs';
            submitBtn.className = "bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg text-sm shadow-sm transition flex items-center space-x-1";
            selectColor('bg-white');
        }

        // Bootstrapping
        loadNotes();