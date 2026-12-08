const STORAGE_KEY = 'taskflow-tasks';

let tasks = loadTasks();

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getAllTasks() {
  return [...tasks];
}

export function addTask(title) {
  const newTask = { id: crypto.randomUUID ? crypto.randomUUID() : Date.now(), title: title.trim(), completed: false };
  tasks = [...tasks, newTask];
  saveTasks();
  return newTask;
}

export function editTask(id, title) {
  tasks = tasks.map((task) => String(task.id) === String(id) ? { ...task, title: title.trim() } : task);
  saveTasks();
  return getAllTasks();
}

export function deleteTask(id) {
  tasks = tasks.filter((task) => String(task.id) !== String(id));
  saveTasks();
  return getAllTasks();
}

export function toggleTask(id) {
  tasks = tasks.map((task) => String(task.id) === String(id) ? { ...task, completed: !task.completed } : task);
  saveTasks();
  return getAllTasks();
}

export function getFilteredTasks(filter = 'all') {
  if (filter === 'completed') return tasks.filter(({ completed }) => completed);
  if (filter === 'pending') return tasks.filter(({ completed }) => !completed);
  return getAllTasks();
}

export function getTaskStatistics() {
  return tasks.reduce((stats, { completed }) => {
    stats.total += 1;
    completed ? stats.completed += 1 : stats.pending += 1;
    return stats;
  }, { total: 0, completed: 0, pending: 0 });
}
