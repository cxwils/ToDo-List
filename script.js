// Retrieve todo from local storage or initialize an empty array

let ToDo = JSON.parse(localStorage.getItem("ToDo")) || [];
const ToDoInput = document.getElementById("ToDoInput");
const ToDoList = document.getElementById("ToDoList");
const ToDoCount = document.getElementById("ToDoCount");
const addButton = document.querySelector(".button");
const deleteButton = document.getElementById("deletebutton");

// Initialize 
document.addEventListener("DOMContentLoaded", function()
{
addButton.addEventListener("click", addTask);
ToDoInput.addEventListener('keydown', function(event) {
    if (event.key === "Enter")
    {
        event.preventDefault();
        addTask();
    }
});
    deleteButton.addEventListener("click", deleteAllTasks);
    displayTasks();
});

function addTask()
{
    const newTask = ToDoInput.value.trim();
    if (newTask !== " ")
    {
        ToDo.push({
            text: newTask, 
            disabled: false
        });
        saveToLocalStorage();
        ToDoInput.value = " ";
        displayTasks();
    }
}

function deleteAllTasks()
{
    ToDo = [];
    saveToLocalStorage();
    displayTasks();
}

function displayTasks()
{
    ToDoList.innerHTML = " ";
    ToDo.forEach((item, index) => 
        {
            const p = document.createElement("p");
            p.innerHTML = `
                <div class = "todo-container">
                    <input type = "checkbox" class ="todo-checkbox" 
                    id = "input-${index}"${item.disabled ? "checked"
                    : " "
                    } >
                <p id = "todo-${index}" class = "${item.disabled ? "disabled" : " "}" 
                onclick = "editTask(${index})">${item.text}
                </p>
                </div>
            `;
            p.querySelector(".todo-checkbox").addEventListener("change", () => 
            {
                toggleTask(index);
            });
            ToDoList.appendChild(p);
        }
    );
    ToDoCount.textContent = ToDo.length;
}

function editTask(index)
{
    const ToDoItem = document.getElementById(`ToDo-${index}`);
    const existingText = ToDo[index].text;
    const inputElement = document.createElement("input");

    inputElement.value = existingText;
    ToDoItem.replaceWith(inputElement);
        inputElement.focus();
    inputElement.addEventListener("blur", function(){
        const updatedText = inputElement.value.trim();
        if (updatedText)
        {
            ToDo[index].text = updatedText;
            saveToLocalStorage();
        }
        displayTasks();
    });
}

function toggleTask(index)
{
    ToDo[index].disabled = !ToDo[index].disabled;
    saveToLocalStorage();
    displayTasks();
}

function saveToLocalStorage()
{
    localStorage.setItem("ToDo", JSON.stringify(ToDo));
}