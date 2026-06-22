const taskInput = document.getElementById("task");
const priorityInput = document.getElementById("priority");
const deadInput = document.getElementById("dead");
const Button = document.getElementById("Btn");
const taskList = document.querySelector(".task-list");


Button.addEventListener("click", () => {
    const task = taskInput.value;
    const priority = priorityInput.value;
    const deadline = deadInput.value;

    console.log("Task =", task);
console.log("Deadline =", deadline);
    if (task.trim() === "" || deadline === "") {
        alert("Please select an upcoming date for the deadline.")
        return; // Don't add task if task or deadline is empty
    }


    const selectedDate = new Date(deadline);
    const currentDate = new Date();


    if (selectedDate <= currentDate) {
        alert("Please select an upcoming date for the deadline.");
        return; // Don't add task if deadline is not in the future
    }



    const taskItem = document.createElement("div");
    taskItem.classList.add("task");
    taskItem.innerHTML = `
    <div class="task-row">
    <p>${task}</p>
    <p>Priority: ${priority}</p>
    <p>Deadline: ${deadline}</p>
    <button class="mark-done">Mark Done</button>
  `;

    taskList.appendChild(taskItem);

    taskInput.value = "";
   priorityInput.value = "Top priority";
    deadInput.value = "";
});

taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("mark-done")) {
        const taskItem = event.target.parentElement;
        taskItem.style.backgroundColor = "#f2f2f2";
        event.target.disabled = true;
    }
});