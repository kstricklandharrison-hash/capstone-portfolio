const form = document.getElementById("signup-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const roleSelect = document.getElementById("role");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const ageError = document.getElementById("age-error");
const roleError = document.getElementById("role-error");
const formStatus = document.getElementById("form-status");

emailInput.addEventListener("input", () => {
  if (emailInput.value.includes("@")) {
    emailError.textContent = "";
  }
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim() !== "") {
    nameError.textContent = "";
  }
});

ageInput.addEventListener("input", () => {
  if (ageInput.value.trim() !== "") {
    ageError.textContent = "";
  }
});

roleSelect.addEventListener("change", () => {
  if (roleSelect.value.trim() !== "") {
    roleError.textContent = "";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;
  formStatus.textContent = "";

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your full name.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  const emailValue = emailInput.value.trim();
  if (emailValue === "") {
    emailError.textContent = "Please enter your email address.";
    isValid = false;
  } else if (!emailValue.includes("@")) {
    emailError.textContent = "Email must include @.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  if (ageInput.value.trim() === "") {
    ageError.textContent = "Please enter your age.";
    isValid = false;
  } else {
    ageError.textContent = "";
  }

  if (roleSelect.value.trim() === "") {
    roleError.textContent = "Please select a role.";
    isValid = false;
  } else {
    roleError.textContent = "";
  }

  if (isValid) {
    formStatus.textContent = "Form submitted successfully!";
  }
});
