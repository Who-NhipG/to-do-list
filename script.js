const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskTime = document.getElementById("taskTime");
const taskPriority = document.getElementById("taskPriority");

addBtn.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    const timeValue = taskTime.value;
    const priorityValue = taskPriority.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    
    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");

    const taskName = document.createElement("span");
    taskName.textContent = taskText;
    taskName.classList.add("task-name");

    const taskDetails = document.createElement("small");
    taskDetails.textContent = `Time: ${timeValue || "No time"} | Priority: ${priorityValue}`;
    taskDetails.classList.add("task-details");

    const priorityClass = priorityValue.toLowerCase();
    li.classList.add(priorityClass);

    taskInfo.appendChild(taskName);
    taskInfo.appendChild(document.createElement("br"));
    taskInfo.appendChild(taskDetails);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    taskTime.value = "";
    taskPriority.value = "Low";
});