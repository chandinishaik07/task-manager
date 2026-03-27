const API = 'http://localhost:5000/api/tasks';
let allTasks = [];
let currentFilter = 'all';

// Load tasks when page opens
window.onload = fetchTasks;

async function fetchTasks() {
  const res = await fetch(API);
  allTasks = await res.json();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  let filtered = allTasks;
  if (currentFilter === 'pending') filtered = allTasks.filter(t => !t.completed);
  if (currentFilter === 'completed') filtered = allTasks.filter(t => t.completed);

  if (filtered.length === 0) {
    list.innerHTML = '<p style="text-align:center; color:#999; margin-top:20px;">No tasks found!</p>';
    return;
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? 'checked' : ''}
          onchange="toggleTask('${task._id}', this.checked)" />
        <span class="task-title">${task.title}</span>
      </div>
      <button class="delete-btn" onclick="deleteTask('${task._id}')">🗑️</button>
    `;
    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById('taskInput');
  const title = input.value.trim();
  if (!title) return alert('Please enter a task!');

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });

  input.value = '';
  fetchTasks();
}

async function toggleTask(id, completed) {
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  fetchTasks();
}

function filterTasks(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderTasks();
}