function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach(function(item){

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
            </div>
        `;

        totalPrice += item.price;

    });

    total.innerText = "₹" + totalPrice;
}

displayCart();
function goToPayment(){
    window.location.href = "payment.html";
}
function placeOrder(){

    localStorage.removeItem("cart"); // cart clear

    alert("🎉 Order Placed Successfully!");

    window.location.href = "index.html"; // back to home
}
function goToAddress(){
    window.location.href = "address.html";
}