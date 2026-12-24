"use strict";

// These local examples use sample values only. The walkthrough text,
// gallery links and all comparison panels also work without scripting.
for (const group of document.querySelectorAll(".options")) {
  const choices = group.querySelectorAll("button");
  const panels = group.nextElementSibling.querySelectorAll(".panel");
  function select(index) {
    choices.forEach((choice, i) => {
      choice.setAttribute("aria-pressed", i === index);
      panels[i].hidden = i !== index;
    });
  }
  choices.forEach((button, i) => button.addEventListener("click", () => select(i)));
  select(0);
  group.hidden = false;
}

const approve = document.getElementById("approve");
if (approve) {
  approve.hidden = false;
  let applied = false;
  approve.addEventListener("click", () => {
    applied = !applied;
    for (const cell of document.querySelectorAll("[data-fix]")) {
      if (applied) cell.textContent = cell.dataset.fix;
      else cell.replaceChildren(...cell.previousElementSibling.cloneNode(true).childNodes);
      cell.classList.toggle("corrected", applied);
    }
    approve.textContent = applied ? "Take back" : "Approve trim";
    approve.nextElementSibling.textContent = applied ? "2 work-copy values changed" : "Dots show spaces";
  });
}

const step = document.getElementById("step");
if (step) {
  step.hidden = false;
  const lines = document.querySelectorAll(".trace pre span");
  let position = 0;
  step.addEventListener("click", () => {
    position = (position + 1) % 3;
    lines.forEach((line, i) => line.classList.toggle("active", i === position + 1));
    document.getElementById("bonus").textContent = position >= 1 ? "600" : "NULL";
    document.getElementById("total").textContent = position === 2 ? "4,600" : "NULL";
    step.textContent = position === 2 ? "Restart" : "Step over";
    step.nextElementSibling.textContent = "Paused at line " + (13 + position);
  });
}
