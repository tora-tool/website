"use strict";

// Each thumbnail link still opens its full-size image without JavaScript.
const frame = document.querySelector(".frame");
const views = document.querySelectorAll(".switcher a");
for (const view of views) {
  view.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of views) item.removeAttribute("aria-current");
    view.setAttribute("aria-current", "true");
    frame.href = view.href;
    frame.querySelector("img").src = view.href;
    frame.querySelector("img").alt = view.dataset.alt;
    frame.closest("figure").querySelector("figcaption p").textContent = view.dataset.caption;
  });
}

const preview = document.querySelector("dialog");
frame?.addEventListener("click", (event) => {
  if (!preview.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  preview.querySelector("img").src = frame.href;
  preview.querySelector("img").alt = frame.querySelector("img").alt;
  preview.querySelector("a").href = frame.href;
  preview.showModal();
});
preview?.addEventListener("click", (event) => {
  if (event.target === preview) preview.close();
});
