let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editingIndex = null;

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const category = document.getElementById('task-category');
const priority = document.getElementById('task-priority');
const list = document.getElementById('task-list');

function renderTasks() {
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const item = document.createElement('div');
    item.className = 'task-item';
    if (task.completed) item.classList.add('completed');

    const header = document.createElement('div');
    header.className = 'task-header';

    const title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = task.text;

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.completed;
    check.onchange = () => {
      task.completed = check.checked;
      saveAndRender();
    };

    header.appendChild(title);
    header.appendChild(check);

    const meta = document.createElement('div');
    meta.className = 'task-meta';
    meta.textContent = `${task.category} • ${task.priority}`;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.onclick = () => {
      input.value = task.text;
      category.value = task.category;
      priority.value = task.priority;
      editingIndex = index;
    };

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => {
      tasks.splice(index, 1);
      saveAndRender();
    };

    actions.appendChild(edit);
    actions.appendChild(del);

    item.appendChild(header);
    item.appendChild(meta);
    item.appendChild(actions);

    list.appendChild(item);
  });
}

form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  const cat = category.value.trim();
  const prio = priority.value;

  if (!text) return alert("Task can't be empty!");

  const task = { text, category: cat, priority: prio, completed: false };

  if (editingIndex !== null) {
    tasks[editingIndex] = task;
    editingIndex = null;
  } else {
    tasks.push(task);
  }

  input.value = '';
  category.value = '';
  priority.value = 'Medium';

  saveAndRender();
};

function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

renderTasks();
