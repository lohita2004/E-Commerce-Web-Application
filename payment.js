function placeOrder() {

  localStorage.removeItem("cart");

  alert("🎉 Order Placed Successfully!");

  window.location.href = "index.html";
}