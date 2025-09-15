import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { updateProfile } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const signupBtn = document.querySelector(".submit-btn");
const closeBtn = document.querySelector(".close-x");
const modalOkBtn = document.querySelector(".modal-button");
const errorMessage = document.querySelector(".error-message");
const modal = document.querySelector(".modal-overlay");
const signupForm = document.querySelector(".signup-form");
const loader = document.querySelector(".loader");
const mainContent = document.querySelector(".main-container");

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  return emailRegex.test(email);
}

// SignupForm validation
function validateSignupForm(firstName, lastName, email, password) {
  let isValid = true;

  // Reset errors
  if (firstNameError) firstNameError.textContent = "";
  if (lastNameError) lastNameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";

  if (!firstName && !lastName && !email && !password) {
    showModal("All fields are required.");
    isValid = false;
  }

  // Validate first name
  if (!firstName) {
    firstNameError.textContent = "First name is required.";
    isValid = false;
  } else if (firstName.length < 2) {
    firstNameError.textContent = "First name must be at least 2 characters.";
    isValid = false;
  }

  // Validate last name
  if (!lastName) {
    lastNameError.textContent = "Last name is required.";
    isValid = false;
  } else if (lastName.length < 2) {
    lastNameError.textContent = "Last name must be at least 2 characters.";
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

async function signUp(firstName, lastName, email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`.trim()
    });

    localStorage.setItem("firstName", firstName);
    localStorage.setItem("email", email);
  } catch (error) {
    showModal(
      "Invalid signup details. Please correct the errors and try again."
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

signupBtn.addEventListener("click", (e) => {
  loader.style.display = "flex";
  mainContent.style.display = "none";

  setTimeout(() => {
    window.location.href = "app.html";
  }, 2000);

  e.preventDefault();

  if (firstNameError) firstNameError.textContent = "";
  if (lastNameError) lastNameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  if (
    !validateSignupForm(
      firstName.value,
      lastName.value,
      email.value,
      password.value
    )
  ) {
    showModal(
      "Invalid signup details. Please correct the errors and try again."
    );
    return;
  }
  signUp(firstName.value, lastName.value, email.value, password.value);
  signupForm.reset();
});

window.addEventListener("load", (e) => {
  signupForm.reset();
});
