let input = document.getElementById('task-input');
let btn = document.getElementById('add-btn');
let myList = document.getElementById('todo-list');

btn.addEventListener('click', function(){
 let currentValue = input.value;
 let newItem = document.createElement('li');
 newItem.textContent =currentValue
myList.appendChild(newItem);
})