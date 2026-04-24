const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const todos = [];

function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const text = document.createElement('span');
    text.textContent = todo;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Remove';
    deleteButton.addEventListener('click', () => {
      todos.splice(index, 1);
      renderTodos();
    });

    li.appendChild(text);
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const task = todoInput.value.trim();
  if (!task) return;
  todos.push(task);
  todoInput.value = '';
  renderTodos();
});

renderTodos();
