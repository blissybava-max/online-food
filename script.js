let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;
    displayCart();
}

function displayCart() {
    let output = "";

    cart.forEach((item, index) => {
        output += `
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>
            <br>
        `;
    });

    document.getElementById("cartItems").innerHTML =
        output || "Your cart is empty.";

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    alert("Your order placed successfully!");

    cart = [];
    total = 0;
    displayCart();
}