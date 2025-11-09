// script.js
/* Populate and power the gallery.
   Only HTML, CSS, and JavaScript are used.
   Replace the IMAGES src paths with your files inside ./images.
*/

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1592859600972-1b0834d83747?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170", title: "Forest Path", category: "nature" },
  { src: "https://plus.unsplash.com/premium_photo-1674331242299-7b460b4771b6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764", title: "Glacier Lake", category: "nature" },
  { src: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",   title: "Neon Street", category: "city" },
  { src: "https://images.unsplash.com/photo-1669461202389-859d0ab12b49?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",   title: "Sunset Towers", category: "city" },
  { src: "https://plus.unsplash.com/premium_photo-1669638780828-fbbe3088074a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170", title: "Candid Smile", category: "people" },
  { src: "https://plus.unsplash.com/premium_photo-1741366435429-cf44a5ccaa24?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", title: "Portrait Light", category: "people" },
  { src: "https://plus.unsplash.com/premium_photo-1664371674830-aa12607fd1ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688",title: "Curious Cat", category: "animals" },
  { src: "https://images.unsplash.com/photo-1686762198021-7f3220b2be73?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",title: "Blue Macaw", category: "animals" },
  { src: "https://images.unsplash.com/photo-1578294178395-72e8dd5d0559?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1140",   title: "Berry Tart", category: "food" },
  { src: "https://images.unsplash.com/photo-1625938145312-c18f06f53be0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",   title: "Sushi Set", category: "food" },
  { src: "https://images.unsplash.com/photo-1559767180-47d8f4919e5d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=715", title: "Sand Dunes", category: "nature" },
  { src: "https://images.unsplash.com/photo-1747801593297-2852b7559441?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688",   title: "Riverside Bridge", category: "city" }
];

// Fallback: if you only have one file (e.g., image.jpg), uncomment below to test
// for (let i = 0; i < IMAGES.length; i++) IMAGES[i].src = "image.jpg";

const galleryEl  = document.getElementById("gallery");
const searchEl   = document.getElementById("searchInput");
const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

let currentIndex = -1;
let visibleIndexes = []; // indexes currently visible after filters/search

// Create gallery cards
function renderGallery(items){
  galleryEl.innerHTML = "";
  const frag = document.createDocumentFragment();

  items.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "card";
    li.tabIndex = 0;
    li.dataset.index = idx;
    li.dataset.category = item.category;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;

    const fig = document.createElement("figure");
    fig.className = "thumb-wrap";

    const img = document.createElement("img");
    img.className = "thumb";
    img.src = item.src;
    img.alt = item.title;
    img.loading = "lazy";
    fig.appendChild(img);

    const meta = document.createElement("div");
    meta.className = "meta";

    const h = document.createElement("h3");
    h.className = "title-sm";
    h.textContent = item.title;

    const openBtn = document.createElement("button");
    openBtn.className = "open-btn";
    openBtn.type = "button";
    openBtn.textContent = "Open";
    openBtn.addEventListener("click", () => openLightbox(idx));

    meta.append(h, openBtn);
    li.append(badge, fig, meta);
    frag.appendChild(li);

    // Enter animation after laid out
    requestAnimationFrame(() => li.classList.add("ready"));

    // Click on image also opens
    img.addEventListener("click", () => openLightbox(idx));
    // Keyboard open (Enter/Space) when card focused
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  galleryEl.appendChild(frag);
}

// Filtering
function applyFilters(){
  const active = document.querySelector(".filter-btn.is-active")?.dataset.filter || "*";
  const q = (searchEl.value || "").trim().toLowerCase();

  visibleIndexes = [];
  Array.from(galleryEl.children).forEach((li, domIdx) => {
    const item = IMAGES[domIdx];
    const matchesCat = active === "*" || item.category === active;
    const matchesSearch = item.title.toLowerCase().includes(q);
    const show = matchesCat && matchesSearch;
    li.style.display = show ? "" : "none";
    if (show) visibleIndexes.push(domIdx);
  });

  showToast(`${visibleIndexes.length} image${visibleIndexes.length === 1 ? "" : "s"} shown`);
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-selected","false"); });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected","true");
    applyFilters();
  });
});

searchEl.addEventListener("input", () => applyFilters());

// Lightbox
const lightbox   = document.getElementById("lightbox");
const lbImg      = document.getElementById("lbImage");
const lbCaption  = document.getElementById("lbCaption");
const btnClose   = document.querySelector(".lb-close");
const btnPrev    = document.querySelector(".lb-prev");
const btnNext    = document.querySelector(".lb-next");

function openLightbox(idx){
  // If filters applied, map to the visible order
  const initial = visibleIndexes.includes(idx) ? idx : visibleIndexes[0] ?? idx;
  currentIndex = initial;

  updateLightbox();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // prevent background scroll
}

function closeLightbox(){
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
  currentIndex = -1;
}

function updateLightbox(){
  const item = IMAGES[currentIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbCaption.textContent = `${item.title} • ${item.category}`;
  // Preload neighbors
  preload(currentIndex - 1);
  preload(currentIndex + 1);
}

function next(){ 
  if (visibleIndexes.length){
    const pos = visibleIndexes.indexOf(currentIndex);
    currentIndex = visibleIndexes[(pos + 1) % visibleIndexes.length];
  } else {
    currentIndex = (currentIndex + 1) % IMAGES.length;
  }
  updateLightbox();
}
function prev(){
  if (visibleIndexes.length){
    const pos = visibleIndexes.indexOf(currentIndex);
    currentIndex = visibleIndexes[(pos - 1 + visibleIndexes.length) % visibleIndexes.length];
  } else {
    currentIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
  }
  updateLightbox();
}

btnClose.addEventListener("click", closeLightbox);
btnNext .addEventListener("click", next);
btnPrev .addEventListener("click", prev);

lightbox.addEventListener("click", (e) => {
  // close when clicking outside the stage
  const withinStage = e.target.closest(".lb-stage");
  if (!withinStage) closeLightbox();
});

// Keyboard controls
window.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

// Touch swipe for next/prev
let startX = 0;
lbImg.addEventListener("touchstart", (e) => startX = e.touches[0].clientX, { passive: true });
lbImg.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); }
});

// Utilities
function preload(i){
  const item = IMAGES[(i + IMAGES.length) % IMAGES.length];
  const img = new Image();
  img.src = item.src;
}

// Tiny toast
const toast = document.getElementById("toast");
let toastTimer;
function showToast(text){
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1400);
}

// Init
function init(){
  renderGallery(IMAGES);
  // Build visible list initially
  visibleIndexes = IMAGES.map((_, i) => i);
  applyFilters();
}
document.addEventListener("DOMContentLoaded", init);
