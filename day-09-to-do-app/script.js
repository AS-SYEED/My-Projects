// Day 9 — to-do app: add a task and list tasks.
// Scope for today only: add + list. Complete/delete (Day 10), filters
// (Day 11) and browser storage (Day 12) are separate days, so they are
// deliberately not built here. Tasks live in memory only for now.

const MAX_LENGTH = 200;

// Pure logic, exported for Node so it can be tested without a browser.
// Returns { tasks } on success, or { error } when the text is not usable.
function addTask(tasks, text) {
  const trimmed = String(text).trim();
  if (!trimmed) {
    return { error: "Type a task first — empty tasks are not added." };
  }
  if (trimmed.length > MAX_LENGTH) {
    return { error: "That task is too long — keep it under 200 characters." };
  }
  return { tasks: [...tasks, { text: trimmed, done: false }] };
}

function taskCountLabel(tasks) {
  const n = tasks.length;
  return n === 1 ? "1 task" : n + " tasks";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { addTask, taskCountLabel, MAX_LENGTH };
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
      li.textContent = task.text;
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
