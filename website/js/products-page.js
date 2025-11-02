// Products Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    let currentProducts = [...products];
    
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    
    // Apply initial filters from URL
    if (categoryParam) {
        document.getElementById('category-filter').value = categoryParam;
        currentProducts = getProductsByCategory(categoryParam);
    }
    
    if (searchParam) {
        document.getElementById('search-input').value = searchParam;
        currentProducts = searchProducts(searchParam);
    }
    
    // Render initial products
    renderProducts(currentProducts, 'product-list');
    
    // Filter event listeners
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    categoryFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    sortFilter.addEventListener('change', applyFilters);
    
    // Search functionality
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function applyFilters() {
        const category = categoryFilter.value;
        const priceRange = priceFilter.value;
        const sortBy = sortFilter.value;
        
        // Start with all products or search results
        let filtered = searchParam ? searchProducts(searchParam) : [...products];
        
        // Apply category filter
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
        
        // Apply price filter
        filtered = filterByPrice(filtered, priceRange);
        
        // Apply sorting
        filtered = sortProducts(filtered, sortBy);
        
        // Render filtered products
        renderProducts(filtered, 'product-list');
    }
    
    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        } else {
            window.location.href = 'products.html';
        }
    }
});
