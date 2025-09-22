const modal = document.getElementById("recipeModal");
const modalImage = document.getElementById("modalImage"); 
const modalTitle = document.getElementById("modalTitle");
const modalIngredients = document.getElementById("modalIngredients");
const modalMethod = document.getElementById("modalMethod");
const modalNutrition = document.getElementById("modalNutrition");
const closeBtn = document.querySelector(".close-btn");

document.querySelectorAll(".recipe-card").forEach(card => {
  card.addEventListener("click", () => {
   
    const imgSrc = card.querySelector("img").src;
    modalImage.src = imgSrc;
    modalImage.alt = card.dataset.title;

    modalTitle.textContent = card.dataset.title;

    try {
      const ingredients = JSON.parse(card.dataset.ingredients);
      modalIngredients.innerHTML = ingredients.map(i => `<li>${i}</li>`).join("");
    } catch (err) {
      modalIngredients.innerHTML = card.dataset.ingredients;
    }

    try {
      const methodSteps = JSON.parse(card.dataset.method);
      modalMethod.innerHTML = methodSteps.map(step => `<li>${step}</li>`).join("");
    } catch (err) {
      modalMethod.innerHTML = card.dataset.method;
    }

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

    modal.style.display = "block";
  });
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

const modalImg = document.getElementById('modalImage');
modalImg.src = modalImg.dataset.src; 
