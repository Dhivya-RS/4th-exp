// Checkout Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'products.html';
        return;
    }
    
    renderCheckoutSummary();
    
    // Form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    // Card number formatting
    const cardNumber = document.getElementById('card-number');
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // Expiry date formatting
    const cardExpiry = document.getElementById('card-expiry');
    if (cardExpiry) {
        cardExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // CVV validation
    const cardCvv = document.getElementById('card-cvv');
    if (cardCvv) {
        cardCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
});

function renderCheckoutSummary() {
    const checkoutItems = document.getElementById('checkout-items');
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const subtotal = getCartTotal();
    const shipping = subtotal > 1000 ? 0 : 50;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;
    
    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;
}

function handleCheckout(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        shipping: {
            name: document.getElementById('shipping-name').value,
            email: document.getElementById('shipping-email').value,
            phone: document.getElementById('shipping-phone').value,
            address: document.getElementById('shipping-address').value,
            city: document.getElementById('shipping-city').value,
            state: document.getElementById('shipping-state').value,
            zip: document.getElementById('shipping-zip').value
        },
        payment: {
            cardNumber: document.getElementById('card-number').value,
            cardName: document.getElementById('card-name').value,
            cardExpiry: document.getElementById('card-expiry').value,
            cardCvv: document.getElementById('card-cvv').value
        },
        items: cart,
        total: getCartTotal() + (getCartTotal() > 1000 ? 0 : 50) + (getCartTotal() * 0.1)
    };
    
    // Validate form
    if (!validateCheckoutForm(formData)) {
        return;
    }
    
    // Simulate order processing
    const orderId = 'ORD-' + Date.now();
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({
        id: orderId,
        ...formData,
        date: new Date().toISOString(),
        status: 'Processing'
    });
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    clearCart();
    
    // Show success message and redirect
    alert(`Order placed successfully! Your order ID is: ${orderId}`);
    window.location.href = 'index.html';
}

function validateCheckoutForm(formData) {
    // Validate shipping info
    if (!formData.shipping.name || formData.shipping.name.length < 3) {
        alert('Please enter a valid name');
        return false;
    }
    
    if (!validateEmail(formData.shipping.email)) {
        alert('Please enter a valid email');
        return false;
    }
    
    if (!formData.shipping.phone || formData.shipping.phone.length < 10) {
        alert('Please enter a valid phone number');
        return false;
    }
    
    if (!formData.shipping.address || formData.shipping.address.length < 5) {
        alert('Please enter a valid address');
        return false;
    }
    
    // Validate payment info
    const cardNumber = formData.payment.cardNumber.replace(/\s/g, '');
    if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
        alert('Please enter a valid 16-digit card number');
        return false;
    }
    
    if (!formData.payment.cardName || formData.payment.cardName.length < 3) {
        alert('Please enter the cardholder name');
        return false;
    }
    
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(formData.payment.cardExpiry)) {
        alert('Please enter a valid expiry date (MM/YY)');
        return false;
    }
    
    if (formData.payment.cardCvv.length !== 3 || !/^\d+$/.test(formData.payment.cardCvv)) {
        alert('Please enter a valid 3-digit CVV');
        return false;
    }
    
    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
