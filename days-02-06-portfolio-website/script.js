// Day 2 — structure only. Contact form handling comes on Day 6.

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("form-status").textContent =
    "Thanks! The form will be wired up on Day 6.";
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
