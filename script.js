const checkbox = document.getElementById("complete-toggle");
const card = document.querySelector(".todo-card");
const status = document.getElementById("status");
const timeRemaining = document.getElementById("time-remaining");

const dueDate = new Date("2026-03-01T18:00:00");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    const hours = Math.abs(Math.floor(diff / (1000 * 60 * 60)));
    timeRemaining.textContent = `Overdue by ${hours} hour(s)`;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    timeRemaining.textContent = "Due now!";
  } else if (days === 1) {
    timeRemaining.textContent = "Due tomorrow";
  } else {
    timeRemaining.textContent = `Due in ${days} days`;
  }
}

updateTime();
setInterval(updateTime, 60000);

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    card.classList.add("completed");
    status.textContent = "Done";
  } else {
    card.classList.remove("completed");
    status.textContent = "Pending";
  }
});

document.querySelector("[data-testid='test-todo-edit-button']")
  .addEventListener("click", () => console.log("Edit clicked"));

document.querySelector("[data-testid='test-todo-delete-button']")
  .addEventListener("click", () => alert("Delete clicked"));