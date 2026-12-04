//Elementet e html
const registerForm = document.querySelector("#registerForm");

const fullname = document.querySelector("#fullname");
const email = document.querySelector("#email");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const gender = document.querySelector("#gender");
const terms = document.querySelector("#terms");
const registerMessage = document.querySelector("#registerMessage");

//dy fjalkalimet a jan te njejta
function kontrolloFjakalimet(fjalkalimi, konfirmimi){
    return fjalkalimi === konfirmimi;
}

//shfaqja e mesazit ne faqe
function shfaqMesazhin(teksti,tipi){
    registerMessage.textContent = teksti;
    registerMessage.classList.remove("success","error");
    registerMessage.classList.add(tipi);
}

//dergojm submit te formularit
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
  
    //heqim hapesirat e panevojshme
    fullname.value = fullname.value.trim();
    email.value = email.value.trim();
    username.value = username.value.trim();
  
    //kontrollimi i fushave qe te mos jen bosh
    if (
      fullname.value === "" ||
      email.value === "" ||
      username.value === ""
    ) {
      shfaqMesazhin("Please fill in all required fields!", "error");
      return;
    }

    //gatsia e fjalkalimit per < 8
    if (password.value.length < 8) {
    shfaqMesazhin(
        "Password must contain at least 8 characters!",
        "error"
        );
        return;
        }

     //a jan fjalkalimet e njejta
     if (!kontrolloFjakalimet(password.value, confirmPassword.value)){
        shfaqMesazhin("Passwords do not match!", "error");
        confirmPassword.focus();
        return;
        }

        //pranimi i rregullave
        if (!terms.checked){
            shfaqMesazhin("You must accept the terms and rules!", "error");
            return;
            }

        shfaqMesazhin(
          "Registration form completed successfully! Welcome to Roselle.",
          "success"
        );
      });      