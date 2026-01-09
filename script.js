const workouts = {
  monday: {
    title: "Chest + Abs",
    folder: "chest",
    exercises: [
      "Barbell Bench Press",
      "Incline Dumbbell Press",
      "Chest Fly",
      "Push-ups",
      "Hanging Leg Raises",
    ],
  },
  tuesday: {
    title: "Back + Core",
    folder: "back",
    exercises: [
      "Pull-ups",
      "Lat Pulldown",
      "Barbell Row",
      "Face Pull",
      "Plank",
    ],
  },
  wednesday: {
    title: "Legs",
    folder: "legs",
    exercises: ["Squats", "Leg Press", "Romanian Deadlift", "Calf Raises"],
  },
  thursday: {
    title: "Shoulders + Arms",
    folder: "shoulders",
    exercises: [
      "Overhead Press",
      "Lateral Raises",
      "Rear Delt Raises",
      "Barbell Curl",
      "Triceps Pushdown",
    ],
  },
  friday: {
    title: "Full Body",
    folder: "chest",
    exercises: ["Dumbbell Bench", "Pull-ups", "Walking Lunges"],
  },
  saturday: {
    title: "Core + Cardio",
    folder: "core",
    exercises: ["Crunch", "Hanging Leg Raises", "Russian Twist", "Plank"],
  },
};

function showDay(day) {
  const workout = workouts[day];
  const container = document.getElementById("workout");
  container.innerHTML = `<h2>${workout.title}</h2>`;

  workout.exercises.forEach((ex) => {
    const div = document.createElement("div");
    div.className = "exercise";
    div.innerText = ex;
    div.onclick = () => loadVideo(workout.folder, ex);
    container.appendChild(div);
  });
}

function loadVideo(folder, exercise) {
  const video = document.getElementById("exerciseVideo");
  const title = document.getElementById("exerciseTitle");
  title.innerText = exercise;
  video.src = `videos/${folder}/${exercise}.mp4`;
  video.load();
  video.play();
}

// Load Monday by default
showDay("monday");
