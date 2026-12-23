const addButton = document.getElementById("add-list");
const taskInput = document.getElementById("text-input");
const taskList = document.getElementById("my-tasks");

let taskLists = [];
if (localStorage.getItem("savedTasks")) {
  taskLists = JSON.parse(localStorage.getItem("savedTasks"));
}

function saveTasks() {
  localStorage.setItem("savedTasks", JSON.stringify(taskLists));
}
taskLists.forEach(task => {
  createTask(task);
});

function createTask(task) {
  // create task elements
    const taskItem = document.createElement("li");
    const checkbox = document.createElement("input");
    const taskTextElement = document.createElement("span");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    // configure checkbox
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    // configure task  text
    taskTextElement.textContent = task.text;
    taskTextElement.classList.add("task-text");
    taskTextElement.style.textDecoration = task.completed ? "line-through" : "none";

    // configure buttons
    editButton.textContent = "EDIT";
    deleteButton.textContent = "DELETE";

    // add elements to the task item
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskTextElement);
    taskItem.appendChild(editButton);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);

      // checkbox functionality
      checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;

        taskTextElement.style.textDecoration = task.completed ? "line-through" : "none";

        saveTasks();
      });

      // delete functionality
      deleteButton.addEventListener("click", () => {
        const index = taskLists.indexOf(task);

        taskLists.splice(index, 1);
        saveTasks();
        taskItem.remove();
      });

      // edit functionality
      editButton.addEventListener("click", () => {
        taskItem.textContent = "";

        const editInput = document.createElement("input");
        const clearButton = document.createElement("button");
        const saveButton = document.createElement("button");

        editInput.value = task.text;
        clearButton.textContent = "CLEAR";
        saveButton.textContent = "SAVE";

        taskItem.appendChild(editInput);
        taskItem.appendChild(clearButton);
        taskItem.appendChild(saveButton);

        clearButton.addEventListener("click", () => {
          editInput.value = "";
        });
        saveButton.addEventListener("click", () => {
          const newTask = editInput.value.trim();
          if (newTask !== "") {
            task.text = newTask;
            taskTextElement.textContent = task.text;

            saveTasks();

            editInput.remove();
            clearButton.remove();
            saveButton.remove();

            taskItem.appendChild(checkbox);
            taskItem.appendChild(taskTextElement);
            taskItem.appendChild(editButton);
            taskItem.appendChild(deleteButton);
          }
        });
      });
};

addButton.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  const task = {
    text: taskText,
    completed: false
  };

  if (taskText !== "") {
    taskLists.push(task);
    saveTasks();
    createTask(task);
    taskInput.value = "";
  }
});

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addButton.click();
  }
});