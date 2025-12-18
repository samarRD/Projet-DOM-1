// --------- Fonction mise à jour du total ---------
function updateTotal() {
  let total = 0;
  let products = document.querySelectorAll(".list-products .card");

  products.forEach((product) => {
    let unitPrice = parseFloat(
      product.querySelector(".unit-price").textContent
    );
    let quantity = parseInt(product.querySelector(".quantity").textContent);

    total += unitPrice * quantity;
  });

  document.querySelector(".total").textContent = total + " $";
}

// --------- Boutons PLUS ---------
document.querySelectorAll(".fa-plus-circle").forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantityTag = this.parentNode.querySelector(".quantity");
    quantityTag.textContent = parseInt(quantityTag.textContent) + 1;
    updateTotal();
  });
});

// --------- Boutons MINUS ---------
document.querySelectorAll(".fa-minus-circle").forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantityTag = this.parentNode.querySelector(".quantity");
    let quantity = parseInt(quantityTag.textContent);

    if (quantity > 0) {
      quantityTag.textContent = quantity - 1;
      updateTotal();
    }
  });
});

// --------- Boutons DELETE ---------
document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
  btn.addEventListener("click", function () {
    // supprime la carte complète
    this.closest(".card-body").parentNode.remove();
    updateTotal();
  });
});

// --------- Boutons LIKE ---------
document.querySelectorAll(".fa-heart").forEach((btn) => {
  btn.addEventListener("click", function () {
    btn.classList.toggle("liked");
  });
});

// Initialisation
updateTotal();
