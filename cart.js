// Cart State Management

// Initialize cart from localStorage
function getCart() {
    const cart = localStorage.getItem('masaleCart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('masaleCart', JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
// Add item to cart
// Add item to cart
function addToCart(id, name, price, imageSrc, weight = '200g') { // Default to 200g if not provided
    let cart = getCart();
    // Unique identifier for cart item is combination of ID and Weight
    const existingItem = cart.find(item => item.id === id && item.weight === weight);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            imageSrc: imageSrc,
            weight: weight,
            quantity: 1
        });
    }

    saveCart(cart);

    saveCart(cart);
}

// Visual feedback helper
function showAddedFeedback(btn) {
    if (!btn) return;
    const originalText = btn.innerText;
    const originalBg = btn.style.backgroundColor;
    const originalColor = btn.style.color;
    const originalBorder = btn.style.borderColor;

    btn.innerText = "Added!";
    btn.style.backgroundColor = "#2e7d32";
    btn.style.color = "white";
    btn.style.borderColor = "#2e7d32";

    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = originalBg;
        btn.style.color = originalColor;
        btn.style.borderColor = originalBorder;
    }, 1000);
}

// Helper to normalize weight for comparison
function normalizeWeight(w) {
    if (w === 'undefined' || w === 'null' || w === undefined || w === null) return 'undefined'; // Treat all missing as same
    return String(w);
}

// Remove item from cart
function removeFromCart(id, weight) {
    let cart = getCart();
    // Use loose comparison or normalization for weight
    cart = cart.filter(item => !(item.id === id && normalizeWeight(item.weight) === normalizeWeight(weight)));
    saveCart(cart);
    loadCartPage(); // Refresh the page content
}

// Update quantity
function updateQuantity(id, weight, change) {
    let cart = getCart();
    const item = cart.find(item => item.id === id && normalizeWeight(item.weight) === normalizeWeight(weight));

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id, weight);
            return;
        }
    }

    saveCart(cart);
    loadCartPage();
}

// Update header cart count
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBtns = document.querySelectorAll('.header-actions .btn-secondary');
    cartBtns.forEach(btn => {
        btn.innerText = `Cart (${totalItems})`;
        // Make the cart button clickable to go to cart page
        btn.onclick = () => window.location.href = 'cart.html';
    });
}

// Load cart page rendering
function loadCartPage() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');

    if (!cartItemsContainer) return; // Not on cart page

    const cart = getCart();

    const emptyMsg = document.getElementById('cart-empty-msg');
    const filledContent = document.getElementById('cart-filled-content');

    if (cart.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (filledContent) filledContent.style.display = 'none';
        if (cartTotalContainer) cartTotalContainer.innerText = '₹0.00';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (filledContent) filledContent.style.display = 'block';

    let total = 0;
    let html = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        html += `
            <tr>
                <td data-label="Product">
                    <div class="cart-product-info">
                        <img src="${item.imageSrc}" style="width: 50px; height: 50px; object-fit: contain; margin-right: 10px;">
                        <span style="font-weight: 600;">${item.name} (${item.weight || 'Standard'})</span>
                    </div>
                </td>
                <td data-label="Price">₹${item.price}</td>
                <td data-label="Quantity">
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.id}', '${item.weight}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', '${item.weight}', 1)">+</button>
                    </div>
                </td>
                <td data-label="Total">₹${itemTotal}</td>
                <td data-label="Remove"><button onclick="removeFromCart('${item.id}', '${item.weight}')" class="btn-remove">×</button></td>
            </tr>
        `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotalContainer.innerText = '₹' + total;
}

// Checkout simulation
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        // Redundant check if UI is hidden, but good for safety
        alert("Your cart is empty!");
        return;
    }

    if (confirm(`Total amount is ₹${document.getElementById('cart-total').innerText.replace('₹', '')}. Proceed to payment?`)) {
        alert("Payment Successful! Thank you for your order.");
        localStorage.removeItem('masaleCart');
        window.location.href = 'index.html';
    }
}

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.checkout = checkout;
window.showAddedFeedback = showAddedFeedback;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    loadCartPage();
});
