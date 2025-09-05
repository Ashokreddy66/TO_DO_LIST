/* focus on mian idea of Js
1.save the data in this we save data in list.
2.Generate the html in this case i generate creating element div off class name  task-detals
3.put it into on the page
*/ 



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];/*empty array*/ 
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
            /*Filter Tasks  chatgpt */
function renderTasks() {
  taskList.innerHTML = "";
  const search = document.getElementById("searchTask").value.toLowerCase();
  const filterCategory = document.getElementById("filterCategory").value;
  const filterStatus = document.getElementById("filterStatus").value;

  tasks.filter(task => task.text.toLowerCase().includes(search) &&
      (filterCategory === "All" || task.category === filterCategory) &&
      (filterStatus === "All" || 
        (filterStatus === "Completed" && task.completed) || 
        (filterStatus === "Pending" && !task.completed))
    )
          /*Filter Tasks*/

          /*List Created*/
    .forEach((task, index) => {
      const li = document.createElement("li");
      li.className = "task-item";
        /*List Created*/

                /** put it on the page */
      const taskDetails = document.createElement("div");
      taskDetails.className = "task-details";
      taskDetails.innerHTML = `
        <span class="${task.completed ? 'task-completed' : ''}">${task.text}</span>
        <small> ${task.date} | 🏷️ ${task.category} ${task.time}</small>
      `;

      const actions = document.createElement("div");
      actions.className = "task-actions";
      actions.innerHTML = `
        <button class="complete-btn">${task.completed ? "Undo" : "Done"}</button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      `;

      // Complete
      actions.querySelector(".complete-btn").onclick = () => {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
      };

      // Edit
      actions.querySelector(".edit-btn").onclick = () => {
        const newText = prompt("Edit task:", task.text);
        if (newText) {
          task.text = newText;
          saveTasks();
          renderTasks();
        }
      };

      // Delete
      actions.querySelector(".delete-btn").onclick = () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      };

      li.appendChild(taskDetails);
      li.appendChild(actions);
      taskList.appendChild(li);
    });
}

addTaskBtn.addEventListener("click", () => {
  const text = document.getElementById("taskText").value.trim();
  const date = document.getElementById("taskDate").value || "No Due Date";
  const category = document.getElementById("taskCategory").value;
  const time = document.getElementById("taskTime").value;


  if (text === "") {
    alert("Please enter a task!");
    return;
  }
       /* push into empty array*/
  tasks.push({ text, date,time, category, completed: false });
  saveTasks();
  renderTasks();

  document.getElementById("taskText").value = "";
  document.getElementById("taskDate").value = "";
});

document.getElementById("searchTask").addEventListener("input", renderTasks);
document.getElementById("filterCategory").addEventListener("change", renderTasks);
document.getElementById("filterStatus").addEventListener("change", renderTasks);

renderTasks();



  /* Set Alaram but i See in chatgpt i understand  */
setInterval(() => {
  const now = new Date();
  const currentDate = now.toISOString().split("T")[0]; // yyyy-mm-dd
  const currentTime = now.toTimeString().slice(0,5);   // hh:mm

  tasks.forEach(task => {
   if (!task.completed && task.date === currentDate && task.time === currentTime) {
  console.log("Alarm triggered for:", task.text); //  check console
  alert(`⏰ Reminder: ${task.text}`);
  const audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
  audio.play();
  task.completed = true;
  saveTasks();
  renderTasks();
    }
  });
}, 60000); 
