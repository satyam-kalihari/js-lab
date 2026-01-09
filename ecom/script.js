document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.querySelector(".product-grid");
  const cartItemsList = document.getElementById("cart-items");
  const cartTotalElement = document.getElementById("cart-total");

  let cart = [];

  productGrid.addEventListener("click", (event) => {
    if (event.target.classList.contains("add-to-cart-btn")) {
      const button = event.target;
      const name = button.dataset.name;

      const price = parseFloat(button.dataset.price);

      addItemToCart(name, price);
    }
  });

  function addItemToCart(name, price) {
    cart.push({ name, price });
    console.log(cart);
    renderCart();
  }

  function renderCart() {
    cartItemsList.innerHTML = "";

    let total = 0;

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      cartItemsList.appendChild(li);
    });

    cartTotalElement.textContent = `Total: $${total.toFixed(2)}`;
  }
});
