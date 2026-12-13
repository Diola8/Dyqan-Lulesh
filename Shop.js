//elementet html

//butonat by now
const productButtons = document.querySelectorAll(".product-button");

//popup i porosis
const orderModal = document.querySelector("#orderModal");

//popup i konfirmimit
const confirmationModal = document.querySelector("#confirmationModal");

//popup i falenderimit
const thankYouModal = document.querySelector("#thankYouModal");

//elementet e formularit
const orderForm = document.querySelector("#orderForm");
const quantityInput = document.querySelector("#quantity");

//elementet ku shfaqen te dhenat e produktit
const selectedProduct = document.querySelector("#selectedProduct");
const selectedPrice = document.querySelector("#selectedPrice");
const totalPrice = document.querySelector("#totalPrice");

//elementet e konfirmimit
const confirmProduct = document.querySelector("#confirmProduct");
const confirmQuantity = document.querySelector("#confirmQuantity");
const confirmPayment = document.querySelector("#confirmPayment");
const confirmTotal = document.querySelector("#confirmTotal");

//butonat e popup-eve
const closeOrder = document.querySelector("#closeOrder");
const cancelPurchase = document.querySelector("#cancelPurchase");
const completePurchase = document.querySelector("#completePurchase");
const finishPurchase = document.querySelector("#finishPurchase");

//variablat
// Ruajme produktin e zgjedhur
let productName = "";

//cmimi i produktit
let productPrice = 0;

//cmimi total
let calculatedTotal = 0;

//funksioni i llogaritjes totale
function llogaritCmimin() {

    //sasia e zgjedhur
    const quantity = Number(quantityInput.value);

    //kontrollon sasin
    if (!Number.isInteger(quantity) || quantity < 1) {
        calculatedTotal = 0;
        totalPrice.textContent = "Invalid quantity";
        return;
    }

    //llogarit cmimin total
    calculatedTotal = productPrice * quantity;

    //shfaq cmimin total
    totalPrice.textContent = "€" + calculatedTotal.toFixed(2);
}


//hapja e popup-porosi 
productButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        //kartela e produktit
        const productCard = button.parentElement.parentElement;

        //emri i produktit
        productName = button.getAttribute("data-product");

        //cmimi i produktit
        const priceText = productCard.querySelector(".price").textContent;

        //kthen cmimin ne numer
        productPrice = Number(priceText.replace("€", ""));

        //shfaq emrin dhe cmimin
        selectedProduct.textContent = productName;
        selectedPrice.textContent = "€" + productPrice.toFixed(2);

        //sasia fillestare
        quantityInput.value = 1;

        //pastron formularin e pageses
        orderForm.reset();

        //rikthen sasin ne 1 pas reset
        quantityInput.value = 1;

        //llogarit cmimin fillestar
        llogaritCmimin();

        //hap popup-in
        orderModal.classList.add("show");

    });
});

//ndryshimi i sasis

//sa here qe ndryshon sasia llogaritet perseri cmimi total
quantityInput.addEventListener("input", function() {
    llogaritCmimin();
});

//konfirmimi i porosis
orderForm.addEventListener("submit", function(event) {

    //parandalon rifreskimin e faqes
    event.preventDefault();

    //merr sasin
    const quantity = Number(quantityInput.value);

    //kontrollon sasin
    if (!Number.isInteger(quantity) || quantity < 1) {

        alert("Please enter a valid quantity.");
        quantityInput.value = 1;
        llogaritCmimin();
        return;
    }

    //merr menyren e pageses
    const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    );

    //a eshte zgjedhur pagesa?
    if (paymentMethod === null) {
        alert("Please select a payment method.");
        return;
    }

    //llogarit cmimin perfundimtar
    llogaritCmimin();

    //sasia jo valide, ndaloje vazhdimin
    if (calculatedTotal <= 0) {
        return;
    }

    //shfaq te dhenat ne popup-in e konfirmimit
    confirmProduct.textContent = productName;

    confirmQuantity.textContent = quantity;

    confirmPayment.textContent = paymentMethod.value;

    confirmTotal.textContent ="€" + calculatedTotal.toFixed(2);

    //mbyll popup-in e porosis
    orderModal.classList.remove("show");

    //hap popup-in e konfirmimit
    confirmationModal.classList.add("show");

});

//kthimi te popup i porosis
cancelPurchase.addEventListener("click", function() {

    //mbyll konfirmimin
    confirmationModal.classList.remove("show");

    //hap perseri formularin e porosise
    orderModal.classList.add("show");
});

//konfirmimi i final i blerjes
completePurchase.addEventListener("click", function() {

    //mbyll popup-in e konfirmimit
    confirmationModal.classList.remove("show");

    //hap popup-in e falenderimit
    thankYouModal.classList.add("show");

});


//mbyllja e popup-it te porosis
closeOrder.addEventListener("click", function() {
    orderModal.classList.remove("show");
});

//perfundimi- kthimi ne dyqan
finishPurchase.addEventListener("click", function() {

    //mbyll popup-in e falenderimit
    thankYouModal.classList.remove("show");

    //pastron formularin
    orderForm.reset();

    //rikthen sasine fillestare
    quantityInput.value = 1;

    //pastron te dhenat e produktit
    productName = "";
    productPrice = 0;
    calculatedTotal = 0;

    selectedProduct.textContent = "Selected Product";
    selectedPrice.textContent = "€0.00";
    totalPrice.textContent = "€0.00";

});
