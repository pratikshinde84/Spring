// Products Page JavaScript
const API_BASE_URL = 'http://localhost:8080/api';
let allProducts = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
}

// Load all products
async function loadProducts() {
    try {
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) loadingSpinner.style.display = 'block';

        const response = await fetch(`${API_BASE_URL}/products`);
        allProducts = await response.json();

        if (loadingSpinner) loadingSpinner.style.display = 'none';
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) loadingSpinner.innerHTML = '<p style="color: red;">Error loading products</p>';
    }
}

// Display products
function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    const noProducts = document.getElementById('noProducts');

    if (!container) return;

    if (!products || products.length === 0) {
        container.innerHTML = '';
        if (noProducts) noProducts.style.display = 'block';
        return;
    }

    if (noProducts) noProducts.style.display = 'none';

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/200?text=${product.name}'">` : '<div style="background: #f0f0f0; display: flex; align-items: center; justify-content: center; min-height: 200px;">📦</div>'}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description || 'No description'}</p>
                ${product.category ? `<span class="product-category">${product.category}</span>` : ''}
                <div class="product-price">$${(product.price || 0).toFixed(2)}</div>
                <div class="product-stock">Stock: ${product.stock || 0} units</div>
                <div class="product-actions">
                    <button class="btn" onclick="alert('Product ID: ${product.id}\\n${product.name}\\nPrice: $${(product.price || 0).toFixed(2)}')" style="background: #667eea; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter products
function filterProducts() {
    const searchTerm = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter')?.value || '';

    let filtered = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                            (product.description && product.description.toLowerCase().includes(searchTerm));
        const matchesCategory = !selectedCategory || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}
