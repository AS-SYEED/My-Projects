# Day 9 — To-do app: add + list (web)

The first step of the Days 9–12 to-do app: type a task, add it, see it
in the list. Everything runs in the browser — no server, no sign-up.

## What Day 9 does

- Add a task from the input (button or Enter key)
- List tasks in the order they were added, with a live task count
- Reject an empty task with an inline error instead of adding a blank row
- Reject a task over 200 characters with an inline error

## What it deliberately does not do yet

- No complete / delete — that is Day 10
- No filters — that is Day 11
- No saving in the browser — that is Day 12, so tasks only live in
  memory for now and disappear on refresh

## Run

Open `index.html` in a browser.

## How it works

The add logic is a pure function (`addTask` in `script.js`, exported for
Node so it can be tested without a browser): it trims the text, rejects
empty or over-long input with an error message, and otherwise returns a
new list with the task appended. The page code only renders that list.
