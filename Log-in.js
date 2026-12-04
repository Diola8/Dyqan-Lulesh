// Elementet e html
const loginForm = document.querySelector("#loginForm");

const email = document.querySelector("#email");
const password = document.querySelector("#password");
const remember = document.querySelector("#remember");

// Shfaqja e mesazhit
function shfaqMesazhin(teksti) {
  alert(teksti);
}

// Dergojm submit te formularit
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Heqim hapesirat e panevojshme
  email.value = email.value.trim();

  // Kontrollimi i fushave qe te mos jen bosh
  if (email.value === "" || password.value === "") {
    shfaqMesazhin("Please fill in all required fields!");
    return;
  }

  // Kontrollimi i gjatesise se fjalekalimit
  if (password.value.length < 8) {
    shfaqMesazhin("Password must contain at least 8 characters!");
    password.focus();
    return;
  }

  // Login i perfunduar
  shfaqMesazhin("Login form completed successfully! Welcome back to Roselle.");
});
