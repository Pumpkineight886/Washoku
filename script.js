// Toggle search box visibility
const searchIcon = document.getElementById("search-icon");
const searchBox = document.getElementById("search-box");

if (searchIcon && searchBox) {
  searchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    searchBox.style.display =
      searchBox.style.display === "none" || searchBox.style.display === ""
        ? "inline-block"
        : "none";
    searchBox.focus();
  });

  // Listen for "Enter" key
  searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const query = searchBox.value.trim();
      if (query) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
      }
    }
  });
}
// ADD TO FAVORITES HANDLER AND DISPLAY FAVORITES ON favorites.html
document.addEventListener("DOMContentLoaded", () => {
  // Handle add to favorites
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const recipe = {
        title: btn.dataset.title,
        url: btn.dataset.url,
        img: btn.dataset.img,
      };

      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      // Check if already exists
      if (!favorites.some((fav) => fav.url === recipe.url)) {
        favorites.push(recipe);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert(`${recipe.title} added to Favorites!`);
      } else {
        alert(`${recipe.title} is already in Favorites.`);
      }
    });
  });

  // Handle display favorites on favorites.html
  const favDiv = document.getElementById("favorites-list");

  if (favDiv) {
    // Only run on favorites.html
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length > 0) {
      favDiv.innerHTML = ""; // clear old content first
      favorites.forEach((fav, index) => {
        const card = document.createElement("div");
        card.classList.add("result-card");

        card.innerHTML = `
          <img src="${fav.img}" alt="${fav.title}">
          <a href="${fav.url}">${fav.title}</a>
          <button class="remove-btn" data-index="${index}">Remove ❌</button>
        `;

        favDiv.appendChild(card);
      });

      // Attach event listeners
      document.querySelectorAll(".remove-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const index = btn.dataset.index;
          favorites.splice(index, 1);
          localStorage.setItem("favorites", JSON.stringify(favorites));
          location.reload();
        });
      });
    } else {
      favDiv.innerHTML = "<p>You have no favorites yet.</p>";
    }
  }
});
