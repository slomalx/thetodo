'use strict';

let addInput = document.getElementById('create_input');
let addButton = document.getElementById('create_button');
let taskField = document.getElementById('task_field');

function addTask() {

    if (addInput.value) {
          let p = document.createElement('p');
    p.textContent = addInput.value;
    taskField.appendChild(p);
    let changeButton = document.createElement('button');
    changeButton.textContent = 'Изменить';
    taskField.appendChild(changeButton)
     let deleteButton = document.createElement('button');
    deleteButton.textContent = 'Удалить';
    taskField.appendChild(deleteButton)
    }
  
}

addButton.addEventListener('click', addTask)

console.log('test');