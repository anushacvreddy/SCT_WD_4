const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = function(){
    loadTasks();
};

function addTask(){

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    createTask(taskInput.value);

    saveTask(taskInput.value);

    taskInput.value = "";

}

function createTask(taskText){

    const li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleComplete(this)">
            ${taskText}
        </span>

        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    taskList.appendChild(li);

}

function toggleComplete(element){

    element.classList.toggle("completed");

}

function deleteTask(button){

    button.parentElement.remove();

    updateLocalStorage();

}

function saveTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task);
    });

}

function updateLocalStorage(){

    let tasks = [];

    document.querySelectorAll("li span").forEach(item => {
        tasks.push(item.innerText);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}