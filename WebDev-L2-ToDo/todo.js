
var taskForm = document.getElementById("taskForm");
var taskInput = document.getElementById("taskInput");
var errorMessage = document.getElementById("errorMessage");

var pendingList = document.getElementById("pendingList");
var completedList = document.getElementById("completedList");
var pendingCount = document.getElementById("pendingCount");
var completedCount = document.getElementById("completedCount");
var pendingEmpty = document.getElementById("pendingEmpty");
var completedEmpty = document.getElementById("completedEmpty");

var STORAGE_KEY = "todoTasks";     
var tasks = loadTasks();           
var editingId = null;             

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
  }
}

function loadTasks() {
  try {
    var saved = localStorage.getItem(STORAGE_KEY);

    if (saved !== null) {
      var data = JSON.parse(saved);

      if (Array.isArray(data)) {
        return data;
      }
    }
  } catch (error) {
  }

  return [];
}


function formatTime(isoString) {
  var date = new Date(isoString);

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function showError(message) {
  errorMessage.textContent = message;
  taskInput.classList.add("invalid");
}

function clearError() {
  errorMessage.textContent = "";
  taskInput.classList.remove("invalid");
}

function findTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      return tasks[i];
    }
  }
  return null;
}


function addTask(text) {
  var task = {
    id: Date.now() + "-" + Math.floor(Math.random() * 1000),
    text: text,
    completed: false,
    addedAt: new Date().toISOString(),
    completedAt: null
  };

  tasks.push(task);
  saveTasks();
  render();
}

function toggleTask(id) {
  var task = findTask(id);

  if (task === null) {
    return;
  }

  task.completed = !task.completed;

  if (task.completed) {
    task.completedAt = new Date().toISOString();   
  } else {
    task.completedAt = null;
  }

  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;                          
  });

  if (editingId === id) {
    editingId = null;
  }

  saveTasks();
  render();
}

function startEditing(id) {
  editingId = id;
  render();
}

function cancelEditing() {
  editingId = null;
  render();
}

function saveEdit(id, newText) {
  var task = findTask(id);

  if (task !== null) {
    task.text = newText;
  }

  editingId = null;
  saveTasks();
  render();
}



function createButton(text, className, onClick) {
  var button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.className = "small-btn " + className;
  button.addEventListener("click", onClick);
  return button;
}

function createTaskItem(task) {
  var li = document.createElement("li");
  li.className = task.completed ? "task done" : "task";

  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.title = task.completed ? "Mark as pending" : "Mark as complete";
  checkbox.setAttribute("aria-label", checkbox.title);
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
  });
  li.appendChild(checkbox);

  var body = document.createElement("div");
  body.className = "task-body";

  var buttons = document.createElement("div");
  buttons.className = "task-buttons";

  if (editingId === task.id) {
    var editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.text;
    editInput.maxLength = 100;

    var trySave = function () {
      var newText = editInput.value.trim();

      if (newText === "") {
        editInput.classList.add("invalid");        
        return;
      }

      saveEdit(task.id, newText);
    };

    editInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        trySave();
      } else if (event.key === "Escape") {
        cancelEditing();
      }
    });

    body.appendChild(editInput);
    buttons.appendChild(createButton("Save", "save-btn", trySave));
    buttons.appendChild(createButton("Cancel", "cancel-btn", cancelEditing));

  } else {
    var text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;                  
    body.appendChild(text);

    var added = document.createElement("span");
    added.className = "time";
    added.textContent = "Added: " + formatTime(task.addedAt);
    body.appendChild(added);

    if (task.completed && task.completedAt) {
      var done = document.createElement("span");
      done.className = "time";
      done.textContent = "Completed: " + formatTime(task.completedAt);
      body.appendChild(done);
    }

    buttons.appendChild(createButton("Edit", "edit-btn", function () {
      startEditing(task.id);
    }));
    buttons.appendChild(createButton("Delete", "delete-btn", function () {
      deleteTask(task.id);
    }));
  }

  li.appendChild(body);
  li.appendChild(buttons);
  return li;
}

function render() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  var pendingTotal = 0;
  var completedTotal = 0;

  tasks.forEach(function (task) {
    var item = createTaskItem(task);

    if (task.completed) {
      completedList.appendChild(item);
      completedTotal = completedTotal + 1;
    } else {
      pendingList.appendChild(item);
      pendingTotal = pendingTotal + 1;
    }
  });

  pendingCount.textContent = pendingTotal + " pending";
  completedCount.textContent = completedTotal + " completed";

  pendingEmpty.classList.toggle("hidden", pendingTotal > 0);
  completedEmpty.classList.toggle("hidden", completedTotal > 0);

  if (editingId !== null) {
    var box = document.querySelector(".edit-input");

    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
}


// =====================================================
// Events
// =====================================================

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();                          

  var text = taskInput.value.trim();

  if (text === "") {
    showError("Please type a task before adding it.");
    return;
  }

  clearError();
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("input", clearError);

render();
