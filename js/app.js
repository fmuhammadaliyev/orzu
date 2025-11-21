// sample data (12 cards)
const sample = [
  {
    id: 1,
    title: "UI Design for Beginners",
    cat: "design",
    level: "beginner",
    rating: 4.8,
    dur: "2-6",
    price: "$24.92",
  },
  {
    id: 2,
    title: "Mobile Dev with React Native",
    cat: "mobile",
    level: "intermediate",
    rating: 4.6,
    dur: "6+",
    price: "$24.92",
  },
  {
    id: 3,
    title: "Design Fundamentals",
    cat: "design",
    level: "beginner",
    rating: 4.3,
    dur: "0-2",
    price: "$24.92",
  },
  {
    id: 4,
    title: "Make Uber Clone App",
    cat: "programming",
    level: "advanced",
    rating: 4.7,
    dur: "6+",
    price: "$24.92",
  },
  {
    id: 5,
    title: "Vue JavaScript Course",
    cat: "programming",
    level: "intermediate",
    rating: 4.4,
    dur: "2-6",
    price: "$24.92",
  },
  {
    id: 6,
    title: "iOS 13 Swift & iOS Development",
    cat: "mobile",
    level: "advanced",
    rating: 4.9,
    dur: "6+",
    price: "$24.92",
  },
  {
    id: 7,
    title: "Learn Programming in 30 Days",
    cat: "programming",
    level: "beginner",
    rating: 4.2,
    dur: "2-6",
    price: "$24.92",
  },
  {
    id: 8,
    title: "Website Dev Zero to Hero",
    cat: "programming",
    level: "intermediate",
    rating: 4.5,
    dur: "6+",
    price: "$24.92",
  },
  {
    id: 9,
    title: "Adobe Illustrator Scratch Course",
    cat: "design",
    level: "advanced",
    rating: 4.1,
    dur: "0-2",
    price: "$24.92",
  },
  {
    id: 10,
    title: "Development Bootcamp",
    cat: "programming",
    level: "beginner",
    rating: 4.6,
    dur: "6+",
    price: "$24.92",
  },
  {
    id: 11,
    title: "React UI Patterns",
    cat: "design",
    level: "intermediate",
    rating: 4.0,
    dur: "2-6",
    price: "$24.92",
  },
  {
    id: 12,
    title: "Design Systems in Practice",
    cat: "design",
    level: "advanced",
    rating: 4.7,
    dur: "6+",
    price: "$24.92",
  },
];

// render cards
const grid = document.getElementById("grid");
function renderCards(list) {
  grid.innerHTML = "";
  list.forEach((s) => {
    const article = document.createElement("article");
    article.className = "card";
    article.dataset.cat = s.cat;
    article.dataset.level = s.level;
    article.dataset.rating = s.rating;
    article.dataset.dur = s.dur;

    article.innerHTML = `
      <div class="thumb" style="background:linear-gradient(135deg,#6ee7b7,#3b82f6);">
        <div style="padding:8px;color:#053e2b">${s.title}</div>
      </div>
      <div class="content">
        <div class="title">${s.title}</div>
        <div class="meta">
          <div class="badges"><span class="badge">${s.cat}</span><span class="badge">${s.level}</span></div>
          <div class="price">${s.price}</div>
        </div>
      </div>
    `;
    grid.appendChild(article);
  });
  updateCount();
}

// filtering
const searchInput = document.getElementById("globalSearch");
function cardsArray() {
  return Array.from(grid.querySelectorAll(".card"));
}
function updateCount() {
  document.getElementById("count").textContent = cardsArray().filter(
    (c) => c.style.display !== "none"
  ).length;
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const checkedCats = Array.from(
    document.querySelectorAll(".filter-cat:checked")
  ).map((i) => i.value);
  const checkedLevels = Array.from(
    document.querySelectorAll(".filter-level:checked")
  ).map((i) => i.value);
  const checkedRatings = Array.from(
    document.querySelectorAll(".filter-rating:checked")
  ).map((i) => Number(i.value));

  cardsArray().forEach((card) => {
    const title = card.querySelector(".title").textContent.toLowerCase();
    const cat = card.dataset.cat;
    const level = card.dataset.level;
    const rating = Number(card.dataset.rating);

    let visible = true;
    if (q && !title.includes(q)) visible = false;
    if (checkedCats.length && !checkedCats.includes(cat)) visible = false;
    if (checkedLevels.length && !checkedLevels.includes(level)) visible = false;
    if (checkedRatings.length && !checkedRatings.some((r) => rating >= r))
      visible = false;

    card.style.display = visible ? "" : "none";
  });
  updateCount();
}

// attach listeners
document
  .querySelectorAll(".filter-cat, .filter-level, .filter-rating")
  .forEach((i) => i.addEventListener("change", applyFilters));
searchInput.addEventListener("input", applyFilters);
document.getElementById("clearFilters").addEventListener("click", () => {
  document
    .querySelectorAll(
      ".filter-cat, .filter-level, .filter-rating, .filter-duration"
    )
    .forEach((i) => (i.checked = false));
  searchInput.value = "";
  applyFilters();
});

// init
renderCards(sample);
