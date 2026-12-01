// Create an empty shopping cart
let cart = [];

// Function to add food items
function addToCart(name, price) {

    // Check if item already exists
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    // Update the cart
    displayCart();
}

// Function to display cart items
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    cartItems.innerHTML = "";

    let totalAmount = 0;

    // Check if cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-message">Your cart is empty!</p>';

    } else {

        cart.forEach((item, index) => {

            let itemTotal = item.price * item.quantity;

            totalAmount += itemTotal;

            cartItems.innerHTML += `
                <div class="cart-item">

                    <span>
                        <strong>${item.name}</strong>
                        <br>
                        ₹${item.price} × ${item.quantity}
                        = ₹${itemTotal}
                    </span>

                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>
            `;
        });
    }

    // Display total amount
    total.innerText = totalAmount;
}

// Function to remove an item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

// Function to clear the complete cart
function clearCart() {

    cart = [];

    displayCart();
}