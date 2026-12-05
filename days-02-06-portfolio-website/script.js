// Day 6 — contact form: validate in the browser, then save the message
// in this browser's localStorage. There is no server yet, so nothing is
// sent anywhere — the README says so, and the success message says so too.

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("name-error"),
    check: (v) => (v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    check: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
        ? ""
        : "Please enter a valid email address, like you@example.com.",
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
    check: (v) => (v.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."),
  },
};

function validateField(field) {
  const message = field.check(field.input.value);
  field.error.textContent = message;
  field.input.classList.toggle("invalid", message !== "");
  field.input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  return message === "";
}

// Clear the error for a field as soon as the user fixes it.
Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.error.textContent) validateField(field);
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const allValid = Object.values(fields).map(validateField).every(Boolean);
  if (!allValid) {
    formStatus.textContent = "Please fix the highlighted fields and try again.";
    formStatus.className = "error";
    return;
  }

  const entry = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    message: fields.message.input.value.trim(),
    sentAt: new Date().toISOString(),
  };
  const saved = JSON.parse(localStorage.getItem("portfolio-messages") || "[]");
  saved.push(entry);
  localStorage.setItem("portfolio-messages", JSON.stringify(saved));

  formStatus.textContent = `Thanks, ${entry.name}! Your message was saved in this browser — no server yet, so it stays on this device.`;
  formStatus.className = "success";
  contactForm.reset();
});

// Day 4 — filter the project cards by status.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    let shown = 0;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.status === filter;
      card.style.display = match ? "" : "none";
      if (match) shown += 1;
    });
    filterStatus.textContent =
      filter === "all"
        ? `Showing all ${shown} projects.`
        : `Showing ${shown} project${shown === 1 ? "" : "s"}: ${button.textContent.trim()}.`;
  });
});
