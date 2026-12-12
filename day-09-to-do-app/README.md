# Day 10 — To-do app: complete + delete (web)

The second step of the Days 9–12 to-do app, building on Day 9's add +
list: tick a task off when it is done, or delete it.

## What Day 10 does

- Tick a task's checkbox to mark it done — it gets struck through and
  muted; untick it to bring it back
- Delete a task with its Delete button
- Count line now shows done tasks too, e.g. "3 tasks • 1 done"
- Keeps Day 9's behaviour: empty and over-200-character tasks are
  rejected with an inline error instead of being added

## What it deliberately does not do yet

- No filters — that is Day 11
- No saving in the browser — that is Day 12, so tasks only live in
  memory for now and disappear on refresh

## Run

Open `index.html` in a browser.

## How it works

The logic is pure functions in `script.js`, exported for Node so it can
be tested without a browser: `addTask` (now gives each task an id in
add order), `toggleTask` (flips `done` for one id, leaves the rest
alone) and `deleteTask` (removes one id). An unknown id leaves the list
unchanged. The page code only renders that list — a checkbox and a
Delete button per task.
