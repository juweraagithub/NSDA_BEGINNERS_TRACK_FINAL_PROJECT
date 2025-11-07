let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

document.getElementById('taskForm').addEventListener('submit', function(e) {
  e.preventDefault();
  addTask();
});

function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (!taskText) {
    alert('Please enter a task!');
    return;
  }

  tasks.push(taskText);
  saveTasks();
  input.value = '';
  showTasks();
  alert('Task added successfully!');
}

function showTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const item = document.createElement('div');
    item.className = 'task-item';

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task;

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => deleteTask(index);

    item.append(text, delBtn);
    list.appendChild(item);
  });

  updateCounter();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  showTasks();
  alert('Task deleted!');
}

function updateCounter() {
  document.getElementById('taskCounter').textContent = `Total Tasks: ${tasks.length}`;
}

document.addEventListener('DOMContentLoaded', showTasks);
