const STORAGE_KEY = 'notes-app-data';
const container = document.getElementById('notes-container');
const addBtn = document.getElementById('add-note-btn');

let notes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function renderNotes() {
  container.innerHTML = '';
  if (notes.length === 0) {
    container.innerHTML = '<div class="empty"><p>No notes yet. Create one to get started!</p></div>';
    return;
  }
  notes.forEach((note, index) => {
    const noteEl = document.createElement('div');
    noteEl.className = 'note';
    noteEl.innerHTML = `
      <textarea placeholder="Write something...">${note.content}</textarea>
      <div class="note-footer">
        <span class="note-date">${new Date(note.date).toLocaleDateString()}</span>
        <button class="delete-btn" data-index="${index}">Delete</button>
      </div>
    `;
    const textarea = noteEl.querySelector('textarea');
    textarea.addEventListener('input', (e) => {
      notes[index].content = e.target.value;
      notes[index].date = new Date();
      saveNotes();
    });
    const deleteBtn = noteEl.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      notes.splice(index, 1);
      saveNotes();
      renderNotes();
    });
    container.appendChild(noteEl);
  });
}

addBtn.addEventListener('click', () => {
  notes.push({
    content: '',
    date: new Date(),
  });
  saveNotes();
  renderNotes();
  const textareas = container.querySelectorAll('textarea');
  textareas[textareas.length - 1].focus();
});

renderNotes();
