const elements = {
  taskList: document.querySelector('#taskList'),
  totalCount: document.querySelector('#totalCount'),
  completedCount: document.querySelector('#completedCount'),
  pendingCount: document.querySelector('#pendingCount'),
  formMessage: document.querySelector('#formMessage'),
  previewProgress: document.querySelector('#previewProgress'),
  previewBar: document.querySelector('#previewBar')
};

export function renderTasks(taskItems, filter) {
  elements.taskList.innerHTML = '';
  if (taskItems.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = filter === 'all' ? '<strong>Your list is ready.</strong><span>Add a task above to make your first move.</span>' : `<strong>No ${filter} tasks yet.</strong><span>Try another filter or add a new task.</span>`;
    elements.taskList.append(emptyState);
    return;
  }
  taskItems.forEach(({ id, title, completed }) => {
    const item = document.createElement('div');
    item.className = `task-item${completed ? ' is-complete' : ''}`;
    item.dataset.id = id;
    item.innerHTML = `<button class="task-check" type="button" data-action="toggle" aria-label="${completed ? 'Mark task pending' : 'Mark task complete'}"></button><span class="task-title"></span><span class="task-status">${completed ? 'Complete' : 'Pending'}</span><span class="task-actions"><button class="icon-button" type="button" data-action="edit">Edit</button><button class="icon-button delete-button" type="button" data-action="delete">Delete</button></span>`;
    item.querySelector('.task-title').textContent = title;
    elements.taskList.append(item);
  });
}

export function renderStatistics({ total, completed, pending }) {
  elements.totalCount.textContent = total;
  elements.completedCount.textContent = completed;
  elements.pendingCount.textContent = pending;
  const percentage = total ? Math.round((completed / total) * 100) : 0;
  elements.previewProgress.textContent = `${percentage}%`;
  elements.previewBar.style.width = `${percentage}%`;
}

export function updateActiveFilter(activeFilter) {
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

export function showFormMessage(message = '') {
  elements.formMessage.textContent = message;
}
