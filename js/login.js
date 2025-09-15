import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const modal = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".close-x");
const modalOkBtn = document.querySelector(".modal-button");
const errorMessage = document.querySelector(".error-message");
const loginBtn = document.querySelector("#login-btn");
const loader = document.querySelector(".loader");
const mainContent = document.querySelector(".login-container");

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// LoginForm validation
function validateLoginForm(email, password) {
  let isValid = true;
  emailError.textContent = "";
  passwordError.textContent = "";

  // Check if all fields are empty
  if (!email && !password) {
    showModal("All fields are required.");
    isValid = false;
  }
  //Validate email
  if (!email) {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!isValidEmail(email)) {
    emailError.textContent = "Invalid email format.";
    isValid = false;
  }

  // Validate password
  if (!password) {
    passwordError.textContent = "password is required.";
    isValid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }
  return isValid;
}

// modal event
function showModal(message) {
  errorMessage.textContent = message;
  modal.style.display = "flex";

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modalOkBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    window.location.href = "app.html";
    const displayName = user.displayName || "User";
    const firstName = displayName.split(" ")[0];

    localStorage.setItem("firstName", firstName);
    localStorage.setItem("email", user.email);
  } catch (error) {
    showModal(
      "Invalid login details. Please correct the errors and try again."
    );
  }
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    if (window.location.pathname.includes("app.html")) {
      window.location.href = "login.html";
    }
  }
});

loginBtn.addEventListener("click", (e) => {
  loader.style.display = "flex";
  mainContent.style.display = "none";

  setTimeout(() => {
    window.location.href = "app.html";
  }, 2000);

  e.preventDefault();
  if (!validateLoginForm(email.value, password.value)) {
    showModal(
      "Invalid login details. Please correct the errors and try again."
    );
  }
  login(email.value, password.value);
});
