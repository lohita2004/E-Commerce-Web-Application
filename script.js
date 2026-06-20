// OPEN SIDEBAR

function openSidebar(){

document.getElementById("sidebar")

.classList.add("active");

document.getElementById("overlay")

.classList.add("active");

}



// CLOSE SIDEBAR

function closeSidebar(){

document.getElementById("sidebar")

.classList.remove("active");

document.getElementById("overlay")

.classList.remove("active");

}



// ADD TO CART

function addToCart(name,price){

let cart = JSON.parse(

localStorage.getItem("cart")

) || [];



cart.push({

name:name,

price:price

});



localStorage.setItem(

"cart",

JSON.stringify(cart)

);



alert(name + " added to cart 🛒");



updateCartCount();

}



// CART COUNT

function updateCartCount(){

let cart = JSON.parse(

localStorage.getItem("cart")

) || [];



let count = cart.length;



let cartCount =

document.getElementById("cart-count");



if(cartCount){

cartCount.innerText = count;

}

}



// PAGE LOAD

window.onload = function(){

updateCartCount();

}



// ESC BUTTON CLOSE

document.addEventListener(

"keydown",

function(event){

if(event.key==="Escape"){

closeSidebar();

}

}

);

function openSidebar(){

document.getElementById("sidebar")

.classList.add("active");

document.getElementById("overlay")

.classList.add("active");

}

function closeSidebar(){

document.getElementById("sidebar")

.classList.remove("active");

document.getElementById("overlay")

.classList.remove("active");

}

function addToCart(name,price){

let cart = JSON.parse(

localStorage.getItem("cart")

) || [];

cart.push({

name:name,

price:price

});

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

alert(name + " added to cart 🛒");

}