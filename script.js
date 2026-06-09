'use strict';
let addInput = document.getElementById('create_input');
let addButton = document.getElementById('create_button');
let taskField = document.getElementById('task_field');

// Массив для хранения задач (каждый объект: { id, text })
let tasks = [];

// Загрузка из localStorage при старте
function loadTasksFromStorage() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
        // Отрисовываем каждую задачу
        tasks.forEach(task => {
            renderTask(task);
        });
    }
}

// Сохранение массива tasks в localStorage
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Создание DOM-элемента задачи и добавление в taskField
function renderTask(task) {
    // Создаём основной блок
    let singleTaskField = document.createElement('div');
    singleTaskField.classList.add('parent');
    singleTaskField.dataset.id = task.id;   // сохраним id для удобства

    // Текст задачи
    let p = document.createElement('p');
    p.textContent = task.text;
    p.classList.add('taskName');
    singleTaskField.appendChild(p);

    // Кнопка "Изменить"
    let changeButton = document.createElement('button');
    changeButton.classList.add('changeButton');
    changeButton.textContent = 'Изменить';
    changeButton.addEventListener('click', () => changeTask(task.id));
    singleTaskField.appendChild(changeButton);

    // Кнопка "Удалить"
    let deleteButton = document.createElement('button');
    deleteButton.textContent = 'Удалить';
    deleteButton.classList.add('deleteButton');
    deleteButton.addEventListener('click', () => deleteTask(task.id));
    singleTaskField.appendChild(deleteButton);

    taskField.appendChild(singleTaskField);
}

// Функция добавления новой задачи
function addTask() {
    if (addInput.value.trim() === '') return; // пустые или пробелы не добавляем

    const newTask = {
        id: Date.now(),          // уникальный идентификатор
        text: addInput.value.trim()
    };

    tasks.push(newTask);
    saveTasksToStorage();        // сохраняем в localStorage
    renderTask(newTask);         // отображаем на странице

    addInput.value = '';         // очищаем поле ввода
}

// Функция изменения задачи
function changeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newText = prompt('Введите новый текст задачи:', task.text);
    if (newText === null || newText.trim() === '') return; // отмена или пустой ввод

    // Обновляем данные в массиве
    task.text = newText.trim();
    saveTasksToStorage();

    // Обновляем отображение на странице
    const taskDiv = document.querySelector(`.parent[data-id='${id}']`);
    if (taskDiv) {
        const p = taskDiv.querySelector('.taskName');
        p.textContent = task.text;
    }
}

// Функция удаления задачи
function deleteTask(id) {
    // Удаляем из массива
    tasks = tasks.filter(t => t.id !== id);
    saveTasksToStorage();

    // Удаляем DOM-элемент
    const taskDiv = document.querySelector(`.parent[data-id='${id}']`);
    if (taskDiv) {
        taskDiv.remove();
    }
}

// Обработчик клика по кнопке "Добавить"
addButton.addEventListener('click', addTask);

// При загрузке страницы восстанавливаем список из localStorage
loadTasksFromStorage();
