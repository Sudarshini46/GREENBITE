document.getElementById("calculatorForm").addEventListener("submit", function(e){
  e.preventDefault();

  // Get input values
  const age = parseInt(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const activityFactor = parseFloat(document.getElementById("activity").value);

  // Calculate BMR
  let bmr;
  if(gender === "male"){
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Calculate TDEE
  const tdee = bmr * activityFactor;

  // Macronutrients (50% carbs, 20% protein, 30% fat)
  const carbs = (tdee * 0.50) / 4;
  const protein = (tdee * 0.20) / 4;
  const fat = (tdee * 0.30) / 9;

  // Animate numbers
  animateValue("bmrOutput", 0, bmr, 1000, "BMR: ", " kcal/day");
  animateValue("tdeeOutput", 0, tdee, 1000, "TDEE: ", " kcal/day");
  animateValue("carbsOutput", 0, carbs, 1000, "", " g");
  animateValue("proteinOutput", 0, protein, 1000, "", " g");
  animateValue("fatOutput", 0, fat, 1000, "", " g");

  // Animate progress bars dynamically based on macronutrient %
  animateBar("carbsBar", 50);   // 50% carbs
  animateBar("proteinBar", 20); // 20% protein
  animateBar("fatBar", 30);     // 30% fat

  // Pop animation effect on results
  const resultsCard = document.getElementById("results");
  resultsCard.style.transform = "scale(1.05)";
  resultsCard.style.transition = "transform 0.3s ease";
  setTimeout(() => {
    resultsCard.style.transform = "scale(1)";
  }, 300);
});

// Function to animate numbers from start to end
function animateValue(id, start, end, duration, prefix = "", suffix = "") {
  let obj = document.getElementById(id);
  let range = end - start;
  let current = start;
  let increment = range / (duration / 16); // approx 60fps
  function update() {
    current += increment;
    if((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      obj.textContent = prefix + current.toFixed(0) + suffix;
      obj.style.textShadow = "0 0 10px #84cc16"; // glowing effect
    } else {
      obj.textContent = prefix + current.toFixed(0) + suffix;
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// Function to animate progress bars
function animateBar(id, targetPercent) {
  const bar = document.getElementById(id);
  let width = 0;
  function frame() {
    if(width >= targetPercent) return;
    width++;
    bar.style.width = width + "%";
    bar.style.boxShadow = "0 0 10px #84cc16";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
