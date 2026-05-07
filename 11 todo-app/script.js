const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');

function createTodoItem(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.textContent = text;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        li.remove();
    });

    li.appendChild(removeBtn);
    return li;
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const todoItem = createTodoItem(text);
    todoList.appendChild(todoItem);
    taskInput.value = '';
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

clearBtn.addEventListener('click', () => {
    const items = Array.from(todoList.querySelectorAll('.todo-item.completed'));
    items.forEach(item => item.remove());
});
