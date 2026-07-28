(() => {
  "use strict";

  const STORAGE_KEY = "daily-ledger-tasks";

  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const errorMsg = document.getElementById("errorMsg");
  const taskList = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  const taskCount = document.getElementById("taskCount");
  const clearDoneBtn = document.getElementById("clearDoneBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const todayDate = document.getElementById("todayDate");

  let tasks = loadTasks();
  let activeFilter = "all";

  // ---------- Persistence ----------
  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      // storage unavailable — app still works for the session
    }
  }

  // ---------- Rendering ----------
  function render() {
    taskList.innerHTML = "";

    const visible = tasks.filter((t) => {
      if (activeFilter === "open") return !t.done;
      if (activeFilter === "done") return t.done;
      return true;
    });

    visible.forEach((task) => {
      taskList.appendChild(buildTaskEl(task));
    });

    const isEmpty = tasks.length === 0;
    const noneVisible = visible.length === 0 && !isEmpty;
    emptyState.classList.toggle("show", isEmpty);
    emptyState.textContent = isEmpty
      ? "The ledger is empty. Add your first entry above."
      : "No entries match this filter.";
    emptyState.classList.toggle("show", isEmpty || noneVisible);

    const openCount = tasks.filter((t) => !t.done).length;
    taskCount.textContent = `${openCount} open · ${tasks.length} total`;
  }

  function buildTaskEl(task) {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " is-done" : "");
    li.dataset.id = task.id;

    const check = document.createElement("button");
    check.type = "button";
    check.className = "task-item__check";
    check.setAttribute("aria-label", task.done ? "Mark as open" : "Mark as done");
    check.innerHTML =
      '<svg viewBox="0 0 16 16"><path d="M2 8.5l3.5 3.5L14 3.5" stroke="#faf7ee" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    check.addEventListener("click", () => toggleDone(task.id));

    const text = document.createElement("span");
    text.className = "task-item__text";
    text.textContent = task.text;

    const stamp = document.createElement("span");
    stamp.className = "task-item__stamp";
    stamp.textContent = "CLOSED";
    stamp.setAttribute("aria-hidden", "true");

    const del = document.createElement("button");
    del.type = "button";
    del.className = "task-item__delete";
    del.setAttribute("aria-label", "Delete task");
    del.textContent = "\u2715";
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(check, text, stamp, del);
    return li;
  }

  // ---------- Actions ----------
  function addTask(rawText) {
    const text = rawText.trim();
    if (!text) {
      errorMsg.textContent = "write something before filing it";
      return false;
    }
    if (text.length > 120) {
      errorMsg.textContent = "keep entries under 120 characters";
      return false;
    }
    errorMsg.textContent = "";
    tasks.unshift({ id: crypto.randomUUID(), text, done: false });
    saveTasks();
    render();
    return true;
  }

  function toggleDone(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.done = !task.done;
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    render();
  }

  function clearDone() {
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
    render();
  }

  // ---------- Events ----------
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = addTask(taskInput.value);
    if (ok) {
      taskInput.value = "";
      taskInput.focus();
    }
  });

  taskInput.addEventListener("input", () => {
    if (errorMsg.textContent) errorMsg.textContent = "";
  });

  clearDoneBtn.addEventListener("click", clearDone);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  // ---------- Init ----------
  todayDate.textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  render();
})();
