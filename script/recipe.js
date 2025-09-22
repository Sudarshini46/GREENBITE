const modal = document.getElementById("recipeModal");
const modalImage = document.getElementById("modalImage"); // new for image
const modalTitle = document.getElementById("modalTitle");
const modalIngredients = document.getElementById("modalIngredients");
const modalMethod = document.getElementById("modalMethod");
const modalNutrition = document.getElementById("modalNutrition");
const closeBtn = document.querySelector(".close-btn");

// Open modal with card data
document.querySelectorAll(".recipe-card").forEach(card => {
  card.addEventListener("click", () => {
    // Set modal image
    const imgSrc = card.querySelector("img").src;
    modalImage.src = imgSrc;
    modalImage.alt = card.dataset.title;

    // Set the title
    modalTitle.textContent = card.dataset.title;

    // Ingredients (unordered list)
    try {
      const ingredients = JSON.parse(card.dataset.ingredients);
      modalIngredients.innerHTML = ingredients.map(i => `<li>${i}</li>`).join("");
    } catch (err) {
      modalIngredients.innerHTML = card.dataset.ingredients;
    }

    // Method steps (ordered list)
    try {
      const methodSteps = JSON.parse(card.dataset.method);
      modalMethod.innerHTML = methodSteps.map(step => `<li>${step}</li>`).join("");
    } catch (err) {
      modalMethod.innerHTML = card.dataset.method;
    }

    // Nutrition info table
    try {
      const nutrition = JSON.parse(card.dataset.nutrition);
      modalNutrition.innerHTML = `
        <table border="1" cellpadding="6" cellspacing="0">
          <tr><th>Nutrient</th><th>Amount</th></tr>
          ${Object.entries(nutrition).map(([key, val]) => `<tr><td>${key}</td><td>${val}</td></tr>`).join("")}
        </table>
      `;
    } catch (err) {
      modalNutrition.innerHTML = card.dataset.nutrition || "";
    }

    // Show modal
    modal.style.display = "block";
  });
});

// Close modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

const modalImg = document.getElementById('modalImage');
modalImg.src = modalImg.dataset.src; // set src dynamically
