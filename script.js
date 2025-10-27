const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');

taskForm.addEventListener('submit', function(add) {
  add.preventDefault();

  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();

  if (!title) {
    alert('Тут должно что-то быть');
    return;
  }

  const taskCard = document.createElement('div');
  taskCard.classList.add('task-card');

  const taskTitle = document.createElement('h3');
  taskTitle.textContent = title;
  taskCard.appendChild(taskTitle);

  if (description) {
    const taskDesc = document.createElement('p');
    taskDesc.textContent = description;
    taskCard.appendChild(taskDesc);
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', () => taskCard.remove());
  taskCard.appendChild(deleteBtn);

  tasksList.appendChild(taskCard);

  taskForm.reset();
});