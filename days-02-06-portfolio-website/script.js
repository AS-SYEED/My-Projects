// Day 2 — structure only. Contact form handling comes on Day 6.

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("form-status").textContent =
    "Thanks! The form will be wired up on Day 6.";
});
