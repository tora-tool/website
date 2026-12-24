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
    document.querySelector("figcaption p").textContent = view.dataset.caption;
  });
}

const preview = document.querySelector("dialog");
frame.addEventListener("click", (event) => {
  if (!preview.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  preview.querySelector("img").src = frame.href;
  preview.querySelector("img").alt = frame.querySelector("img").alt;
  preview.querySelector("a").href = frame.href;
  preview.showModal();
});
preview.addEventListener("click", (event) => {
  if (event.target === preview) preview.close();
});

// GitHub's /latest endpoint excludes prereleases. Keep the static releases
// link available when offline, rate limited or missing a recognized package.
const packages = [
  ["linux", /_ubuntu24\.04_amd64\.deb$/, "Ubuntu 24.04", ".deb"],
  ["linux", /_ubuntu26\.04_amd64\.deb$/, "Ubuntu 26.04", ".deb"],
  ["linux", /_debian13_amd64\.deb$/, "Debian 13", ".deb"],
  ["linux", /_debian-sid_amd64\.deb$/, "Debian unstable (best effort)", ".deb"],
  ["linux", /\.fc44\.x86_64\.rpm$/, "Fedora 44", ".rpm"],
  ["linux", /\.fc45\.x86_64\.rpm$/, "Fedora 45", ".rpm"],
  ["windows", /windows-x64-user\.msi$/, "Current user (no admin needed)", ".msi"],
  ["windows", /windows-x64\.msi$/, "All users", ".msi"],
  ["windows", /windows-x64\.zip$/, "Portable", ".zip"],
  ["mac", /macos-arm64\.zip$/, "TOra for Mac", ".zip"],
];

function showRelease(release) {
  if (!release) return;
  const link = document.createElement("a");
  link.href = release.html_url;
  link.textContent = release.name || release.tag_name;
  const date = new Date(release.published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  document.querySelector("#release-name").replaceChildren(link, " · " + date);
  document.querySelector("#current").textContent = link.textContent;
  document.querySelector("#status").textContent = release.prerelease ? "Pre-release" : "Latest release";
  document.querySelector("#pre").hidden = !release.prerelease;

  for (const [platform, pattern, title, extension] of packages) {
    const asset = release.assets.find((item) => pattern.test(item.name));
    if (!asset) continue;
    const file = document.createElement("a");
    file.href = asset.browser_download_url;
    file.title = asset.name;
    const type = document.createElement("small");
    type.textContent = extension;
    file.append(title, type, document.querySelector(".hero .primary svg").cloneNode(true));
    document.querySelector('[data-platform="' + platform + '"]').append(file);
  }
  for (const group of document.querySelectorAll("[data-platform]")) {
    group.hidden = !group.querySelector("a");
  }
  document.querySelector(".packages").hidden = !document.querySelector(".packages a");
  const sums = release.assets.find((item) => item.name === "SHA256SUMS");
  if (sums) {
    const checksums = document.querySelector("#checksums");
    checksums.href = sums.browser_download_url;
    checksums.hidden = false;
  }
}

fetch("https://api.github.com/repos/tora-tool/tora/releases?per_page=10")
  .then((response) => (response.ok ? response.json() : []))
  .then((releases) => showRelease(releases.find((release) => !release.draft)))
  .catch(() => {
    /* The links to GitHub Releases remain available. */
  });
