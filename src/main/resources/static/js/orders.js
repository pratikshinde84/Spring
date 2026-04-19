// Orders Page JavaScript
const API_BASE_URL = 'http://localhost:8080/api';
let allOrders = [];

// Load orders on page load
document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const emailFilter = document.getElementById('emailFilter');
    const statusFilter = document.getElementById('statusFilter');

    if (emailFilter) emailFilter.addEventListener('input', filterOrders);
    if (statusFilter) statusFilter.addEventListener('change', filterOrders);
}

// Load all orders
async function loadOrders() {
    try {
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) loadingSpinner.style.display = 'block';

        const response = await fetch(`${API_BASE_URL}/orders`);
        allOrders = await response.json();

        if (loadingSpinner) loadingSpinner.style.display = 'none';
        displayOrders(allOrders);
    } catch (error) {
        console.error('Error loading orders:', error);
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) loadingSpinner.innerHTML = '<p style="color: red;">Error loading orders</p>';
    }
}

// Display orders
function displayOrders(orders) {
    const container = document.getElementById('ordersContainer');
    const noOrders = document.getElementById('noOrders');

    if (!container) return;

    if (!orders || orders.length === 0) {
        container.innerHTML = '';
        if (noOrders) noOrders.style.display = 'block';
        return;
    }

    if (noOrders) noOrders.style.display = 'none';

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <h3>Order #${order.id}</h3>
                <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </div>
            <div class="order-details">
                <p><strong>Customer:</strong> ${order.customerName}</p>
                <p><strong>Email:</strong> ${order.customerEmail}</p>
                <p><strong>Phone:</strong> ${order.customerPhone}</p>
                <p><strong>Total Amount:</strong> $${(order.totalAmount || 0).toFixed(2)}</p>
                <p><strong>Created:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div class="order-items">
                <h4>Items:</h4>
                ${order.items && order.items.length > 0 ? `
                    <ul>
                        ${order.items.map(item => `
                            <li>${item.productName} x${item.quantity} = $${(item.subtotal || 0).toFixed(2)}</li>
                        `).join('')}
                    </ul>
                ` : '<p>No items</p>'}
            </div>
            <div class="order-actions">
                <button class="btn" onclick="viewOrderDetails(${order.id})" style="background: #667eea; color: white; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;">View Details</button>
            </div>
        </div>
    `).join('');
}

// Filter orders
function filterOrders() {
    const emailFilter = (document.getElementById('emailFilter')?.value || '').toLowerCase();
    const statusFilter = document.getElementById('statusFilter')?.value || '';

    let filtered = allOrders.filter(order => {
        const matchesEmail = order.customerEmail.toLowerCase().includes(emailFilter);
        const matchesStatus = !statusFilter || order.status === statusFilter;
        return matchesEmail && matchesStatus;
    });

    displayOrders(filtered);
}

// View order details
function viewOrderDetails(orderId) {
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;

    let itemsHTML = '';
    if (order.items && order.items.length > 0) {
        itemsHTML = order.items.map(item => `
            <tr>
                <td>${item.productName}</td>
                <td>${item.quantity}</td>
                <td>$${(item.productPrice || 0).toFixed(2)}</td>
                <td>$${(item.subtotal || 0).toFixed(2)}</td>
            </tr>
        `).join('');
    }

    alert(`
Order #${order.id}
Customer: ${order.customerName}
Email: ${order.customerEmail}
Phone: ${order.customerPhone}
Status: ${order.status}
Total: $${(order.totalAmount || 0).toFixed(2)}
Created: ${new Date(order.createdAt).toLocaleDateString()}
    `);
}

// Close modal
function closeModal() {
    const modal = document.getElementById('orderModal');
    if (modal) modal.style.display = 'none';
}
