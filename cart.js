let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cartItems");
let totalBox = document.getElementById("total");

function loadCart() {

  container.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<h2 style='text-align:center'>🛒 Cart is Empty</h2>";
    totalBox.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {

    total += item.price;

    container.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalBox.innerHTML = "Total: ₹" + total;
}

function removeItem(index) {

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
}

loadCart();