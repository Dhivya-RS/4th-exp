// Product Data
const products = [
    {
        id: 1,
        name: "MacBook Pro 16\"",
        price: 2499.99,
        category: "laptops",
        description: "Powerful laptop for professionals",
        inStock: true
    },
    {
        id: 2,
        name: "Dell XPS 15",
        price: 1899.99,
        category: "laptops",
        description: "Premium Windows laptop",
        inStock: true
    },
    {
        id: 3,
        name: "iPhone 15 Pro",
        price: 1199.99,
        category: "smartphones",
        description: "Latest iPhone with advanced features",
        inStock: true
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        price: 999.99,
        category: "smartphones",
        description: "Flagship Android smartphone",
        inStock: true
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        price: 399.99,
        category: "headphones",
        description: "Premium noise-canceling headphones",
        inStock: true
    },
    {
        id: 6,
        name: "AirPods Pro",
        price: 249.99,
        category: "headphones",
        description: "Wireless earbuds with ANC",
        inStock: true
    },
    {
        id: 7,
        name: "Canon EOS R5",
        price: 3899.99,
        category: "cameras",
        description: "Professional mirrorless camera",
        inStock: true
    },
    {
        id: 8,
        name: "Sony A7 IV",
        price: 2499.99,
        category: "cameras",
        description: "Full-frame mirrorless camera",
        inStock: true
    },
    {
        id: 9,
        name: "HP Spectre x360",
        price: 1599.99,
        category: "laptops",
        description: "Convertible laptop with touchscreen",
        inStock: true
    },
    {
        id: 10,
        name: "Google Pixel 8 Pro",
        price: 899.99,
        category: "smartphones",
        description: "Google's flagship smartphone",
        inStock: true
    },
    {
        id: 11,
        name: "Bose QuietComfort 45",
        price: 329.99,
        category: "headphones",
        description: "Comfortable noise-canceling headphones",
        inStock: true
    },
    {
        id: 12,
        name: "Nikon Z6 III",
        price: 2799.99,
        category: "cameras",
        description: "Versatile full-frame camera",
        inStock: false
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

// Filter products by price range
function filterByPrice(products, priceRange) {
    if (priceRange === 'all') return products;
    
    const ranges = {
        '0-500': [0, 500],
        '500-1000': [500, 1000],
        '1000-2000': [1000, 2000],
        '2000+': [2000, Infinity]
    };
    
    const [min, max] = ranges[priceRange];
    return products.filter(product => product.price >= min && product.price < max);
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sorted;
    }
}

// Search products
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p>${product.description}</p>
            <p class="price">$${product.price.toFixed(2)}</p>
            ${product.inStock 
                ? `<button class="btn btn-primary add-to-cart" data-product-id="${product.id}">Add to Cart</button>`
                : `<button class="btn btn-secondary" disabled>Out of Stock</button>`
            }
        </div>
    `;
}

// Render products
function renderProducts(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (productsToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No products found.</p>';
        return;
    }
    
    container.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
    
    // Add event listeners to "Add to Cart" buttons
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
}
