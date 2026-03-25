let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;

    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("total").innerText = total;

    let li = document.createElement("li");
    li.innerText = name + " - $" + price;
    document.getElementById("cart-items").appendChild(li);
}

function toggleCart() {
    let cartBox = document.getElementById("cart");
    if (cartBox.style.display === "none" || cartBox.style.display === "") {
        cartBox.style.display = "block";
    } else {
        cartBox.style.display = "none";
    }
}

function clearCart() {
    cart = [];
    total = 0;
    document.getElementById("cart-items").innerHTML = "";
    document.getElementById("cart-count").innerText = 0;
    document.getElementById("total").innerText = 0;
}
