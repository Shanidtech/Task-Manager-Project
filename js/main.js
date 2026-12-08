import { addTask, deleteTask, editTask, getFilteredTasks, getTaskStatistics, toggleTask } from './taskService.js';
import { renderStatistics, renderTasks, showFormMessage, updateActiveFilter } from './ui.js';
import { fetchRandomQuote } from './quoteService.js';

let activeFilter = 'all';
const taskForm = document.querySelector('#taskForm');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const refreshQuoteButton = document.querySelector('#refreshQuoteButton');
const quoteText = document.querySelector('#quoteText');
const quoteAuthor = document.querySelector('#quoteAuthor');

function updateDashboard() {
  renderTasks(getFilteredTasks(activeFilter), activeFilter);
  renderStatistics(getTaskStatistics());
}

function handleAddTask(event) {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    showFormMessage('Give your task a name before adding it.');
    taskInput.focus();
    return;
  }
  addTask(title);
  taskInput.value = '';
  showFormMessage('');
  updateDashboard();
  taskInput.focus();
}

function handleTaskAction(event) {
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;
  const item = actionButton.closest('.task-item');
  const taskId = item.dataset.id;
  if (actionButton.dataset.action === 'toggle') toggleTask(taskId);
  if (actionButton.dataset.action === 'delete') deleteTask(taskId);
  if (actionButton.dataset.action === 'edit') {
    const currentTitle = item.querySelector('.task-title').textContent;
    const updatedTitle = window.prompt('Edit your task', currentTitle);
    if (updatedTitle === null) return;
    if (!updatedTitle.trim()) { showFormMessage('A task name cannot be empty.'); return; }
    editTask(taskId, updatedTitle);
  }
  updateDashboard();
}

function handleFilterChange(event) {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  updateActiveFilter(activeFilter);
  updateDashboard();
}

async function loadQuote() {
  quoteText.textContent = 'Loading a thought for today…';
  quoteAuthor.textContent = '';
  refreshQuoteButton.disabled = true;
  try {
    const { text, author } = await fetchRandomQuote();
    quoteText.textContent = `“${text}”`;
    quoteAuthor.textContent = `— ${author}`;
  } catch (error) {
    quoteText.textContent = 'Your next good idea can start with one small step.';
    quoteAuthor.textContent = '— TaskFlow';
  } finally {
    refreshQuoteButton.disabled = false;
  }
}

taskForm.addEventListener('submit', handleAddTask);
taskList.addEventListener('click', handleTaskAction);
document.querySelector('.filter-bar').addEventListener('click', handleFilterChange);
refreshQuoteButton.addEventListener('click', loadQuote);
updateDashboard();
loadQuote();
