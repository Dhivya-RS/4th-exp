// Cart Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
});

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-product-id="${item.id}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-decrease" data-product-id="${item.id}">-</button>
                <input type="number" value="${item.quantity}" min="1" class="qty-input" data-product-id="${item.id}">
                <button class="qty-increase" data-product-id="${item.id}">+</button>
            </div>
            <div>
                <p><strong>$${(item.price * item.quantity).toFixed(2)}</strong></p>
            </div>
            <button class="cart-item-remove" data-product-id="${item.id}">Remove</button>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.qty-decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            const item = cart.find(i => i.id === productId);
            if (item && item.quantity > 1) {
                updateQuantity(productId, item.quantity - 1);
                renderCart();
            }
        });
    });
    
    document.querySelectorAll('.qty-increase').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            const item = cart.find(i => i.id === productId);
            if (item) {
                updateQuantity(productId, item.quantity + 1);
                renderCart();
            }
        });
    });
    
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            const quantity = parseInt(this.value);
            if (quantity > 0) {
                updateQuantity(productId, quantity);
                renderCart();
            }
        });
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            if (confirm('Remove this item from cart?')) {
                removeFromCart(productId);
                renderCart();
            }
        });
    });
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? (subtotal > 1000 ? 0 : 50) : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 && subtotal > 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}
