const slides = [
  {
    quote: "“Every small step you take today builds the stronger, healthier version of you tomorrow.”",
    image: "images/pic 9.jpg"
  },
  {
    quote: "“Your wellness journey isn’t a sprint; it’s a collection of steady steps toward lasting vitality.”",
    image: "images/pic 2.jpg"
  },
  {
    quote: "“Move with purpose, eat with care, and watch small daily choices transform your life.”",
    image: "images/pic 1.jpg"
  },
  {
    quote: "“Better health isn’t about perfection—it’s about showing up for yourself, one step at a time.”",
    image: "images/pic 4.jpg"
  },
  {
    quote: "“Strong bodies and clear minds grow from simple daily actions—start with a single step today.”",
    image: "images/pic 7.jpg"
  },
  {
    quote: "“Every walk, every healthy bite, every deep breath is a step toward a vibrant you.”",
    image: "images/pic 5.jpg"
  }
];


document.addEventListener("DOMContentLoaded", function () {
    const hero = document.getElementById("hero");
    const quote = document.getElementById("quote");

    slides.forEach(slide => {
        const img = new Image();
        img.src = slide.image;
    });

    let index = 0;
    hero.style.backgroundImage = `url('${slides[0].image}')`;

    setInterval(() => {
        quote.classList.add("fade");
        setTimeout(() => {
            index = (index + 1) % slides.length;
            quote.textContent = slides[index].quote;
            hero.style.backgroundImage = `url('${slides[index].image}')`; 
            quote.classList.remove("fade"); 
        }, 500); 
    }, 10000);
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// Wait until the DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  const feedbackForm = document.getElementById("feedbackForm");

  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page from refreshing

    // ---- your code to actually send the feedback can go here ----
    // e.g., sending to a backend with fetch()

    // Show a simple popup success message
    alert("✅ Thank you! Your feedback has been submitted successfully.");

    // Optionally reset the form fields
    feedbackForm.reset();
  });
});

const popup = document.getElementById("successPopup");
feedbackForm.addEventListener("submit", function (e) {
  e.preventDefault();
  popup.classList.add("show");
  feedbackForm.reset();
  // remove after animation so it can be shown again later
  setTimeout(() => popup.classList.remove("show"), 3000);
});










