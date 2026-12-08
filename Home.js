//kartelat e luleve
var flowerCards = document.querySelectorAll(".flower-card");

//shfaqja e mesazhit
function shfaqKoleksionin(emri) {
  alert("You selected: " + emri + "!");
}

//kontrollojm kartelat
for (var i = 0; i < flowerCards.length; i++) {

//shtojme click
flowerCards[i].addEventListener("click", function () {

//marrim emrin e karteles se klikuar
var flowerName = this.querySelector("h3").textContent;

//shfaqja e mesazhit
shfaqKoleksionin(flowerName);

  });
}