const API = "http://localhost:2301/api";

/* SIGNUP */
function signup() {
  fetch(`${API}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Signup successful");
    window.location.href = "login.html";
  });
}

/* LOGIN */
function login() {
  fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.userId) {
      localStorage.setItem("userId", data.userId);
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid login");
    }
  });
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("userId");
  window.location.href = "login.html";
}

/* CHANGE PASSWORD */
function changePassword() {
  const userId = localStorage.getItem("userId");
  fetch(`${API}/changepassword`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      newPassword: newPassword.value
    })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

/* SAVE FITNESS GOAL */
function saveGoal() {
  const userId = localStorage.getItem("userId");

  fetch(`${API}/goals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      targetSteps: steps.value,
      targetCalories: calories.value,
      targetWorkouts: workouts.value
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Goal saved successfully");
    getGoals();
  });
}

/* GET GOALS DASHBOARD */
function getGoals() {
  const userId = localStorage.getItem("userId");

  fetch(`${API}/goals?userId=${userId}`)
    .then(res => res.json())
    .then(goals => {
      goalList.innerHTML = "";
      goals.forEach(goal => {
        const li = document.createElement("li");
        li.innerHTML = `
          Steps: ${goal.targetSteps}<br>
          Calories: ${goal.targetCalories}<br>
          Workouts: ${goal.targetWorkouts}
        `;
        goalList.appendChild(li);
      });
    });
}
