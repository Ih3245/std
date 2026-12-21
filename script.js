const VALID_STUDENT_ID = "24226";
const VALID_PASSWORD = "1234";

const loginForm = document.getElementById("loginForm");
const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const errorMessage = document.getElementById("errorMessage");
const logoutButton = document.getElementById("logoutButton");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentId = document.getElementById("studentId").value.trim();
  const password = document.getElementById("password").value;

  if (studentId === VALID_STUDENT_ID && password === VALID_PASSWORD) {
    errorMessage.textContent = "";
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    errorMessage.textContent = "The student ID or password is incorrect.";
  }
});

logoutButton.addEventListener("click", function () {
  dashboardView.classList.add("hidden");
  loginView.classList.remove("hidden");
  loginForm.reset();
  errorMessage.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
