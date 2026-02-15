const RecipeApp = (() => {

  const recipes = [
    { id:1, title:"Spaghetti", ingredients:["Pasta","Salt"], steps:["Boil","Cook","Serve"] },
    { id:2, title:"Salad", ingredients:["Lettuce","Tomato"], steps:["Cut","Mix","Serve"] }
  ];

  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let searchQuery = "";

  const container = document.querySelector("#recipe-container");
  const counter = document.querySelector("#recipe-count");
  const searchInput = document.querySelector("#search-input");
  const clearBtn = document.querySelector("#clear-search");

  /* ---------- Render ---------- */
  const createCard = (r) => `
    <div class="recipe-card">
      <h3>${r.title}</h3>

      <span class="favorite" data-id="${r.id}">
        ${favorites.includes(r.id) ? "❤️" : "🤍"}
      </span>

      <button data-type="steps" data-id="${r.id}">Steps</button>
      <ul class="hidden" id="steps-${r.id}">
        ${r.steps.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </div>
  `;

  const render = (data) => {
    container.innerHTML = data.map(createCard).join("");
    counter.textContent = `Showing ${data.length} of ${recipes.length} recipes`;
  };

  /* ---------- Search ---------- */
  const applySearch = () => {
    return recipes.filter(r =>
      r.title.toLowerCase().includes(searchQuery) ||
      r.ingredients.some(i => i.toLowerCase().includes(searchQuery))
    );
  };

  /* ---------- Favorites ---------- */
  const toggleFavorite = (id) => {
    id = Number(id);

    favorites = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];

    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    update();
  };

  /* ---------- Update ---------- */
  const update = () => {
    const filtered = applySearch();
    render(filtered);
  };

  /* ---------- Events ---------- */
  let debounce;

  searchInput.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      searchQuery = searchInput.value.toLowerCase();
      update();
    }, 300);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    update();
  });

  container.addEventListener("click", (e) => {
    if (e.target.dataset.type === "steps") {
      document.querySelector(`#steps-${e.target.dataset.id}`)
        .classList.toggle("hidden");
    }

    if (e.target.dataset.id && e.target.classList.contains("favorite")) {
      toggleFavorite(e.target.dataset.id);
    }
  });

  /* ---------- Init ---------- */
  const init = () => {
    update();
    console.log("RecipeJS Final App Ready 🚀");
  };

  return { init };

})();

RecipeApp.init();