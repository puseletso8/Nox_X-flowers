// cart.js
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product, price) {
  cart.push({ product, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  if (cartList && cartTotal) {
    let total = 0;
    cartList.innerHTML = "";
    cart.forEach(item => {
      cartList.innerHTML += `<li>${item.product} - R${item.price}</li>`;
      total += item.price;
    });
    cartTotal.innerText = total;
  }
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let message = "Hello! I'd like to order:\n";
  let total = 0;
  cart.forEach(item => {
    message += `- ${item.product} (R${item.price})\n`;
    total += item.price;
  });
  message += `\nTotal: R${total}`;

  let phoneNumber = "27821234567"; // replace with your WhatsApp number
  let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Update cart on every page load
document.addEventListener("DOMContentLoaded", updateCart);
