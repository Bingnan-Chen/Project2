// AI tools: ChatGPT helped draft and review this project using the Week 9–11
// class examples. The README describes the scope of this assistance.

const themeBtn = document.querySelector("#themeBtn");

// Switch Bootstrap colour modes and announce the button state.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

const itemList = document.querySelector("#itemList");
const savedCount = document.querySelector("#savedCount");
const savedIds = [];

// Create a card and its uniquely labelled dialog from our own data.
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `<div class="col-12 md:col-6 lg:col-4">
    <article class="card h-100">
      <img src="${item.image}" class="activity-image" alt="${item.alt}">
      <div class="card-body d-flex flex-column">
        <p class="eyebrow">${item.category}</p><h3>${item.title}</h3>
        <p>${item.description}</p><p><small>${item.level} · ${item.format}</small></p>
        <div class="d-flex gap-2 flex-wrap mt-auto">
          <button type="button" class="btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="#activity${item.id}" aria-label="Details about ${item.title}">Details</button>
          <button type="button" class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}" data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
      <dialog class="dialog" id="activity${item.id}" aria-labelledby="activityTitle${item.id}">
        <div class="dialog-header"><h4 class="dialog-title" id="activityTitle${item.id}">${item.title}</h4><button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close details"></button></div>
        <div class="dialog-body"><p>${item.description}</p><p>${item.level} · ${item.format}</p><p>Contact the club to check current dates and availability.</p><a href="detail.html">Read the joining guide</a></div>
        <div class="dialog-footer"><button type="button" class="btn-solid theme-primary" data-bs-dismiss="dialog">Close</button></div>
      </dialog>
    </article>
  </div>`;
}

// Draw data-driven cards and announce the result count.
function renderItems(list) {
  itemList.innerHTML = list.length === 0
    ? "<p>No activities match your search.</p>"
    : list.map(cardHTML).join("");
  document.querySelector("#count").textContent = `Showing ${list.length} of ${items.length} activities`;
}

if (itemList) {
  renderItems(items);
  // One container listener handles saving, even after the cards are redrawn.
  itemList.addEventListener("click", event => {
    const button = event.target.closest(".save-btn");
    if (!button) return;
    const id = Number(button.dataset.id);
    const isSaved = button.classList.toggle("is-saved");
    button.textContent = isSaved ? "Saved" : "Save";
    button.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
  });
}

let activeCategory = "All";
let query = "";

// Keep category and search tests together so neither overwrites the other.
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.title.toLowerCase().includes(query)
  );
  renderItems(shown);
}

if (itemList) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  // Connect each category control to the shared filter state.
  filterButtons.forEach(button => {
    // Set the active category and refresh all button states.
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      // Keep visual and accessible filter states consistent.
      filterButtons.forEach(filter => {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", isActive);
      });
      update();
    });
  });
  // Search on each input change, ignoring capital letters.
  document.querySelector("#searchBox").addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
  });
}

const readMoreBtn = document.querySelector("#readMoreBtn");
if (readMoreBtn) {
  // Expand or collapse extra joining information on the guide page.
  readMoreBtn.addEventListener("click", () => {
    const isHidden = document.querySelector("#moreText").classList.toggle("d-none");
    readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
    readMoreBtn.setAttribute("aria-expanded", !isHidden);
  });
}
