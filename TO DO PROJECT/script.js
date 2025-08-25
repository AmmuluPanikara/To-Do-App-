let currentUser = null;

// =============== AUTH SYSTEM ===============
function register() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Enter both username and password!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username]) {
    alert("User already exists! Please login.");
    return;
  }

  users[username] = { password: password, tasks: [] };
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Now login.");
}

function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username] && users[username].password === password) {
    currentUser = username;
    document.getElementById("authContainer").classList.add("hidden");
    document.getElementById("todoContainer").classList.remove("hidden");
    document.getElementById("welcome").innerText = "Welcome, " + username + "!";
    loadTasks();
  } else {
    alert("Invalid username or password!");
  }
}

function logout() {
  currentUser = null;
  document.getElementById("authContainer").classList.remove("hidden");
  document.getElementById("todoContainer").classList.add("hidden");
}

// =============== TO-DO APP ===============
function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  createTaskElement(taskText);

  let users = JSON.parse(localStorage.getItem("users")) || {};
  users[currentUser].tasks.push({ text: taskText, completed: false });
  localStorage.setItem("users", JSON.stringify(users));

  input.value = "";
}

function createTaskElement(taskText, completed = false) {
  let li = document.createElement("li");
  li.textContent = taskText;

  if (completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  let delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.style.marginLeft = "10px";
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
}

function loadTasks() {
  document.getElementById("taskList").innerHTML = "";
  let users = JSON.parse(localStorage.getItem("users")) || {};
  let tasks = users[currentUser].tasks;

  tasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}

function updateLocalStorage() {
  let users = JSON.parse(localStorage.getItem("users")) || {};
  let tasks = [];

  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({ text: li.childNodes[0].textContent, completed: li.classList.contains("completed") });
  });

  users[currentUser].tasks = tasks;
  localStorage.setItem("users", JSON.stringify(users));
}
