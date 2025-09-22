// Workout Data with Emojis
const workouts = {
  arms: {
    none: ["💪 Push-ups", "🤸‍♂️ Tricep Dips", "🙆‍♂️ Arm Circles"],
    dumbbells: ["🏋️‍♂️ Bicep Curls", "🤹 Shoulder Press", "💥 Hammer Curls"]
  },
  legs: {
    none: ["🦵 Squats", "🚶‍♂️ Lunges", "🦶 Calf Raises"],
    dumbbells: ["🏋️ Weighted Squats", "🚶 Lunges with Dumbbells", "💪 Deadlifts"]
  },
  full: {
    none: ["🏃‍♂️ Burpees", "⛰️ Mountain Climbers", "🧘‍♂️ Plank"],
    dumbbells: ["🏋️‍♂️ Dumbbell Clean & Press", "💪 Renegade Rows", "🔥 Thrusters"]
  }
};

const generateBtn = document.getElementById("generateBtn");
const workoutPlan = document.getElementById("workoutPlan");
const timerText = document.getElementById("timerText");
const beep = document.getElementById("beep");

const circle = document.querySelector(".progress-ring__circle");
const radius = circle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;
circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

// Floating icons
const icons = ["🏋️‍♂️","🧘‍♀️","🏃‍♂️","🤸‍♂️","🚴‍♀️","🦵"];
function createFloatingIcon() {
  const icon = document.createElement("div");
  icon.className = "fitness-icon";
  icon.style.left = Math.random() * 90 + "%";
  icon.style.fontSize = (20 + Math.random() * 20) + "px";
  icon.style.animationDuration = (10 + Math.random() * 15) + "s";
  icon.textContent = icons[Math.floor(Math.random() * icons.length)];
  document.body.appendChild(icon);

  setTimeout(() => icon.remove(), 25000);
}
setInterval(createFloatingIcon, 2000);

// Generate Workout
generateBtn.addEventListener("click", () => {
  const bodyPart = document.getElementById("bodyPart").value;
  const equipment = document.getElementById("equipment").value;

  const exercises = workouts[bodyPart][equipment];
  const shuffled = exercises.sort(() => 0.5 - Math.random());
  
  workoutPlan.innerHTML = `<h2>Today's Workout:</h2>`;
  shuffled.forEach((exercise, index) => {
    const div = document.createElement("div");
    div.textContent = `${index + 1}. ${exercise} - 30s`;
    workoutPlan.appendChild(div);
  });

  startTimer(shuffled);
});

// Circular Timer
function setProgress(percent) {
  const offset = circumference - percent / 100 * circumference;
  circle.style.strokeDashoffset = offset;
}

function startTimer(exercises) {
  let current = 0;
  let time = 30;

  timerText.textContent = `${exercises[current]}: ${time}s`;
  setProgress(100);

  const interval = setInterval(() => {
    time--;
    setProgress((time / 30) * 100);
    timerText.textContent = `${exercises[current]}: ${time}s`;

    if (time === 0) {
      beep.play();
      current++;
      if (current < exercises.length) {
        time = 30;
        setProgress(100);
      } else {
        clearInterval(interval);
        timerText.textContent = "🎉 Workout Complete!";
        setProgress(0);
      }
    }
  }, 1000);
}
