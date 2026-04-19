// Dashboard JavaScript
const API_BASE_URL = 'http://localhost:8080/api';

// Load dashboard stats
async function loadDashboardStats() {
    try {
        // Load total products
        const productsResponse = await fetch(`${API_BASE_URL}/products`);
        const products = await productsResponse.json();
        document.getElementById('totalProducts').textContent = products.length;

        // Load total orders
        const ordersResponse = await fetch(`${API_BASE_URL}/orders`);
        const orders = ordersResponse.ok ? await ordersResponse.json() : [];
        document.getElementById('totalOrders').textContent = orders.length;

        // Calculate total revenue
        let totalRevenue = 0;
        if (orders && orders.length > 0) {
            totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
        }
        document.getElementById('totalRevenue').textContent = '$' + totalRevenue.toFixed(2);

        // Get unique categories
        const categories = new Set(products.map(p => p.category).filter(c => c));
        document.getElementById('totalCategories').textContent = categories.size;

    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', loadDashboardStats);
