// Day 10 — to-do app: complete + delete.
// Builds on Day 9 (add + list). Filters (Day 11) and browser storage
// (Day 12) are separate days, so they are deliberately not built here.
// Tasks live in memory only for now.

const MAX_LENGTH = 200;

// Pure logic, exported for Node so it can be tested without a browser.
// Each task is { id, text, done }. ids are 1, 2, 3… in add order, so
// toggling and deleting are deterministic and testable.
// addTask returns { tasks } on success, or { error } when the text is
// not usable. toggleTask / deleteTask return a new list; an unknown id
// leaves the list unchanged.
function nextId(tasks) {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

function addTask(tasks, text) {
  const trimmed = String(text).trim();
  if (!trimmed) {
    return { error: "Type a task first — empty tasks are not added." };
  }
  if (trimmed.length > MAX_LENGTH) {
    return { error: "That task is too long — keep it under 200 characters." };
  }
  return {
    tasks: [...tasks, { id: nextId(tasks), text: trimmed, done: false }],
  };
}

function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

function taskCountLabel(tasks) {
  const n = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const total = n === 1 ? "1 task" : n + " tasks";
  return done === 0 ? total : total + " • " + done + " done";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { addTask, toggleTask, deleteTask, taskCountLabel, MAX_LENGTH };
}

if (typeof document !== "undefined") {
  let tasks = [];

  const form = document.getElementById("add-form");
  const input = document.getElementById("task-input");
  const errorEl = document.getElementById("error");
  const listEl = document.getElementById("task-list");
  const countEl = document.getElementById("count");

  function render() {
    listEl.innerHTML = "";
    tasks.forEach((task) => {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", "Mark done: " + task.text);
      checkbox.addEventListener("change", () => {
        tasks = toggleTask(tasks, task.id);
        render();
      });

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "delete";
      del.textContent = "Delete";
      del.setAttribute("aria-label", "Delete: " + task.text);
      del.addEventListener("click", () => {
        tasks = deleteTask(tasks, task.id);
        render();
      });

      li.append(checkbox, span, del);
      listEl.appendChild(li);
    });
    countEl.textContent = taskCountLabel(tasks);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = addTask(tasks, input.value);
    if (result.error) {
      errorEl.textContent = result.error;
      input.focus();
      return;
    }
    errorEl.textContent = "";
    tasks = result.tasks;
    input.value = "";
    input.focus();
    render();
  });

  input.addEventListener("input", () => { errorEl.textContent = ""; });

  render();
}
