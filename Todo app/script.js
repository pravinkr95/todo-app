// ---------- State: the single source of truth ----------
const STORAGE_KEY = "pravin-todo-tasks";
let tasks = loadTasks(); // array of { id, text, done }

// ---------- Elements ----------
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const counter = document.getElementById("counter");
const message = document.getElementById("message");

// ---------- Save and load (localStorage) ----------
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];                       // first-time visitor: empty list
    const parsed = JSON.parse(raw);            // text -> array
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];                                 // broken or blocked storage
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); // array -> text
  } catch (error) {
    message.textContent = "Could not save. Your browser may be blocking storage.";
  }
}

// ---------- Actions: change the array, then save and redraw ----------
function addTask() {
  const text = input.value.trim();
  if (text === "") {
    message.textContent = "Type a task before adding it.";
    input.focus();
    return;
  }
  message.textContent = "";
  tasks.push({ id: String(Date.now()), text: text, done: false });
  input.value = "";
  input.focus();
  update();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  update();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  update();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  update();
}

function update() {
  saveTasks();
  render();
}

// ---------- Render: rebuild the list from the array ----------
function render() {
  list.replaceChildren();

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark done: " + task.text);

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;              // textContent, never innerHTML

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.textContent = "Delete";
    del.setAttribute("aria-label", "Delete: " + task.text);

    li.append(checkbox, span, del);
    list.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.done).length;
  counter.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
  emptyState.hidden = tasks.length > 0;
  clearBtn.hidden = !tasks.some((t) => t.done);
}

// ---------- Event listeners ----------
addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

clearBtn.addEventListener("click", clearCompleted);

// One listener on the list handles every checkbox and delete button
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  if (event.target.classList.contains("delete-btn")) deleteTask(li.dataset.id);
});
list.addEventListener("change", (event) => {
  const li = event.target.closest("li");
  if (li && event.target.type === "checkbox") toggleTask(li.dataset.id);
});

// ---------- Start ----------
render();
