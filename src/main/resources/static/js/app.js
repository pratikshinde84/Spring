// ==================== Configuration ====================
const API_BASE_URL = 'http://localhost:8080/api';

// ==================== Product Functions ====================

// Load all products
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const products = await response.json();
        displayProducts(products);
        document.getElementById('product-count').textContent = products.length;
        document.getElementById('total-products').textContent = products.length;
    } catch (error) {
        console.error('Error loading products:', error);
        showNotification('Error loading products', 'error');
    }
}

// Display products in grid
function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');
    
    if (!products || products.length === 0) {
        if (grid) grid.innerHTML = '';
        if (noProducts) noProducts.style.display = 'block';
        return;
    }
    
    if (noProducts) noProducts.style.display = 'none';
    
    if (grid) {
        grid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-image">
                    ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.name}">` : '📦'}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description || 'No description'}</p>
                    ${product.category ? `<span class="product-category">${product.category}</span>` : ''}
                    <div class="product-price">$${product.price?.toFixed(2) || '0.00'}</div>
                    <div class="product-stock">Stock: ${product.stock || 0} units</div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
                        <button class="btn btn-secondary" onclick="viewProductDetails(${product.id})">View</button>
                        <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Load featured products (home page)
async function loadFeaturedProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const products = await response.json();
        const featured = products.slice(0, 3);
        const container = document.getElementById('featured-products');
        
        if (container) {
            container.innerHTML = featured.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.name}">` : '📦'}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description || 'No description'}</p>
                        <div class="product-price">$${product.price?.toFixed(2) || '0.00'}</div>
                        <button class="btn btn-primary" style="width: 100%;">Shop Now</button>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading featured products:', error);
    }
}

// View product details
async function viewProductDetails(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        const product = await response.json();
        
        const modal = document.getElementById('details-modal');
        const details = document.getElementById('product-details');
        
        details.innerHTML = `
            <div style="background: white; padding: 20px; border-radius: 8px;">
                <h2>${product.name}</h2>
                <div style="margin: 20px 0;">
                    ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.name}" style="max-width: 100%; height: auto; border-radius: 8px;">` : '<div style="background: #f0f0f0; padding: 50px; text-align: center; font-size: 60px; border-radius: 8px;">📦</div>'}
                </div>
                <p><strong>Description:</strong> ${product.description || 'No description'}</p>
                <p><strong>Price:</strong> <span style="font-size: 24px; color: #667eea; font-weight: bold;">$${product.price?.toFixed(2) || '0.00'}</span></p>
                <p><strong>Category:</strong> ${product.category || 'Uncategorized'}</p>
                <p><strong>In Stock:</strong> ${product.stock || 0} units</p>
                <div style="margin-top: 20px;">
                    <button class="btn btn-primary" onclick="addToCart(${product.id}, '${product.name}', ${product.price}); closeDetails();">Add to Cart</button>
                    <button class="btn btn-secondary" onclick="closeDetails();">Close</button>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
    } catch (error) {
        console.error('Error loading product details:', error);
        showNotification('Error loading product details', 'error');
    }
}

// Add new product
async function addProduct(event) {
    event.preventDefault();
    
    const product = {
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value),
        stock: parseInt(document.getElementById('product-stock').value),
        category: document.getElementById('product-category').value,
        imageUrl: document.getElementById('product-image').value
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });
        
        if (response.ok) {
            showNotification('Product added successfully!', 'success');
            closeAddProductForm();
            loadProducts();
        } else {
            showNotification('Error adding product', 'error');
        }
    } catch (error) {
        console.error('Error adding product:', error);
        showNotification('Error adding product', 'error');
    }
}

// Delete product
async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Product deleted successfully!', 'success');
            loadProducts();
        } else {
            showNotification('Error deleting product', 'error');
        }
    } catch (error) {
        console.error('Error deleting product:', error);
        showNotification('Error deleting product', 'error');
    }
}

// Search products
async function searchProducts() {
    const searchTerm = document.getElementById('search-input').value;
    
    if (!searchTerm) {
        loadProducts();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/search?name=${encodeURIComponent(searchTerm)}`);
        const products = await response.json();
        displayProducts(products);
        document.getElementById('product-count').textContent = products.length;
    } catch (error) {
        console.error('Error searching products:', error);
        showNotification('Error searching products', 'error');
    }
}

// Filter by category
async function filterByCategory() {
    const category = document.getElementById('category-filter').value;
    
    if (!category) {
        loadProducts();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/category/${encodeURIComponent(category)}`);
        const products = await response.json();
        displayProducts(products);
        document.getElementById('product-count').textContent = products.length;
    } catch (error) {
        console.error('Error filtering products:', error);
        showNotification('Error filtering products', 'error');
    }
}

// Filter by price
async function filterByPrice() {
    const maxPrice = document.getElementById('price-range').value;
    document.getElementById('price-value').textContent = maxPrice;
    
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const allProducts = await response.json();
        const filtered = allProducts.filter(p => p.price <= maxPrice);
        displayProducts(filtered);
        document.getElementById('product-count').textContent = filtered.length;
    } catch (error) {
        console.error('Error filtering products:', error);
    }
}

// ==================== Order Functions ====================

// Load all orders
async function loadOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders`);
        const orders = await response.json();
        displayOrders(orders);
        document.getElementById('total-orders').textContent = orders.length;
    } catch (error) {
        console.error('Error loading orders:', error);
        showNotification('Error loading orders', 'error');
    }
}

// Display orders in table
function displayOrders(orders) {
    const tbody = document.querySelector('.orders-table tbody');
    const noOrders = document.getElementById('no-orders');
    
    if (!orders || orders.length === 0) {
        if (tbody) tbody.innerHTML = '';
        if (noOrders) noOrders.style.display = 'block';
        return;
    }
    
    if (noOrders) noOrders.style.display = 'none';
    
    if (tbody) {
        tbody.innerHTML = orders.map(order => `
            <tr>
                <td>#${order.id}</td>
                <td>${order.customerName}</td>
                <td>${order.customerEmail}</td>
                <td>$${order.totalAmount?.toFixed(2) || '0.00'}</td>
                <td><span class="order-status status-${order.status?.toLowerCase() || 'pending'}">${order.status || 'PENDING'}</span></td>
                <td>${order.items ? order.items.length : 0} item(s)</td>
                <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-small btn-secondary" onclick="viewOrderDetails(${order.id})">View</button>
                    <button class="btn btn-small btn-danger" onclick="deleteOrder(${order.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
}

// View order details
async function viewOrderDetails(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/orders/${id}`);
        const order = await response.json();
        
        const modal = document.getElementById('order-details-modal');
        const details = document.getElementById('order-details');
        
        const itemsHtml = order.items ? order.items.map(item => `
            <tr>
                <td>${item.productName}</td>
                <td>${item.quantity}</td>
                <td>$${item.productPrice?.toFixed(2) || '0.00'}</td>
                <td>$${item.subtotal?.toFixed(2) || '0.00'}</td>
            </tr>
        `).join('') : '<tr><td colspan="4">No items</td></tr>';
        
        details.innerHTML = `
            <h2>Order #${order.id}</h2>
            <div style="margin: 20px 0;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <h4>Customer Information</h4>
                        <p><strong>Name:</strong> ${order.customerName}</p>
                        <p><strong>Email:</strong> ${order.customerEmail}</p>
                        <p><strong>Phone:</strong> ${order.customerPhone}</p>
                    </div>
                    <div>
                        <h4>Order Information</h4>
                        <p><strong>Status:</strong> <span class="order-status status-${order.status?.toLowerCase() || 'pending'}">${order.status || 'PENDING'}</span></p>
                        <p><strong>Total:</strong> $${order.totalAmount?.toFixed(2) || '0.00'}</p>
                        <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                </div>
                
                <h4 style="margin-top: 20px;">Items in Order</h4>
                <table class="orders-table" style="margin-top: 10px;">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>
                
                <div style="margin-top: 20px; display: flex; gap: 10px;">
                    <select id="status-update" class="form-control" style="flex: 1;">
                        <option value="">Update Status</option>
                        <option value="CONFIRMED">Confirm</option>
                        <option value="SHIPPED">Ship</option>
                        <option value="DELIVERED">Deliver</option>
                        <option value="CANCELLED">Cancel</option>
                    </select>
                    <button class="btn btn-primary" onclick="updateOrderStatus(${order.id})">Update</button>
                    <button class="btn btn-secondary" onclick="closeOrderDetails();">Close</button>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
    } catch (error) {
        console.error('Error loading order details:', error);
        showNotification('Error loading order details', 'error');
    }
}

// Update order status
async function updateOrderStatus(orderId) {
    const newStatus = document.getElementById('status-update').value;
    
    if (!newStatus) {
        showNotification('Please select a status', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status/${newStatus}`, {
            method: 'PATCH'
        });
        
        if (response.ok) {
            showNotification('Order status updated!', 'success');
            viewOrderDetails(orderId);
            loadOrders();
        } else {
            showNotification('Error updating order status', 'error');
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        showNotification('Error updating order status', 'error');
    }
}

// Add new order
async function addOrder(event) {
    event.preventDefault();
    
    const customerName = document.getElementById('order-name').value;
    const customerEmail = document.getElementById('order-email').value;
    const customerPhone = document.getElementById('order-phone').value;
    
    // Get cart items from localStorage
    const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cartItems.length === 0) {
        showNotification('Please add items to your cart first', 'error');
        return;
    }
    
    const order = {
        customerName,
        customerEmail,
        customerPhone,
        items: cartItems
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(order)
        });
        
        if (response.ok) {
            showNotification('Order created successfully!', 'success');
            localStorage.removeItem('cart');
            closeAddOrderForm();
            loadOrders();
        } else {
            showNotification('Error creating order', 'error');
        }
    } catch (error) {
        console.error('Error creating order:', error);
        showNotification('Error creating order', 'error');
    }
}

// Delete order
async function deleteOrder(id) {
    if (!confirm('Are you sure you want to delete this order?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Order deleted successfully!', 'success');
            loadOrders();
        } else {
            showNotification('Error deleting order', 'error');
        }
    } catch (error) {
        console.error('Error deleting order:', error);
        showNotification('Error deleting order', 'error');
    }
}

// Search orders by email
async function searchOrdersByEmail() {
    const email = document.getElementById('email-filter').value;
    
    if (!email) {
        loadOrders();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders/customer/${encodeURIComponent(email)}`);
        const orders = await response.json();
        displayOrders(orders);
    } catch (error) {
        console.error('Error searching orders:', error);
        showNotification('Error searching orders', 'error');
    }
}

// Filter orders by status
async function filterOrdersByStatus() {
    const status = document.getElementById('status-filter').value;
    
    if (!status) {
        loadOrders();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders/status/${status}`);
        const orders = await response.json();
        displayOrders(orders);
    } catch (error) {
        console.error('Error filtering orders:', error);
        showNotification('Error filtering orders', 'error');
    }
}

// ==================== Cart Functions ====================

function addToCart(productId, productName, price) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if item already exists
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        existingItem.subtotal = existingItem.quantity * price;
    } else {
        cart.push({
            productId,
            productName,
            productPrice: price,
            quantity: 1,
            subtotal: price
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    showNotification(`${productName} added to cart!`, 'success');
}

// ==================== Load Stats ====================

async function loadStats() {
    try {
        const productsResponse = await fetch(`${API_BASE_URL}/products`);
        const products = await productsResponse.json();
        
        const ordersResponse = await fetch(`${API_BASE_URL}/orders`);
        const orders = await ordersResponse.json();
        
        const productsCount = document.getElementById('total-products');
        const ordersCount = document.getElementById('total-orders');
        
        if (productsCount) productsCount.textContent = products.length;
        if (ordersCount) ordersCount.textContent = orders.length;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// ==================== Modal Functions ====================

function showAddProductForm() {
    document.getElementById('product-modal').classList.add('show');
    document.getElementById('product-form').reset();
}

function closeAddProductForm() {
    document.getElementById('product-modal').classList.remove('show');
}

function showAddOrderForm() {
    document.getElementById('order-modal').classList.add('show');
    loadProductsForOrder();
}

function closeAddOrderForm() {
    document.getElementById('order-modal').classList.remove('show');
}

function closeDetails() {
    document.getElementById('details-modal').classList.remove('show');
}

function closeOrderDetails() {
    document.getElementById('order-details-modal').classList.remove('show');
}

// Load products for order form
async function loadProductsForOrder() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const products = await response.json();
        
        const container = document.getElementById('products-select');
        container.innerHTML = `
            <select id="product-select" class="form-control">
                <option value="">Select a product...</option>
                ${products.map(p => `<option value="${p.id}">${p.name} - $${p.price.toFixed(2)}</option>`).join('')}
            </select>
        `;
    } catch (error) {
        console.error('Error loading products for order:', error);
    }
}

// Add order item
function addOrderItem() {
    const select = document.getElementById('product-select');
    const selected = select.options[select.selectedIndex];
    
    if (!selected.value) {
        showNotification('Please select a product', 'error');
        return;
    }
    
    const listContainer = document.getElementById('order-items-list');
    const itemDiv = document.createElement('div');
    itemDiv.className = 'form-group';
    itemDiv.innerHTML = `
        <label>Product: ${selected.text}</label>
        <input type="number" class="form-control" value="1" min="1" placeholder="Quantity">
    `;
    
    listContainer.appendChild(itemDiv);
}

// ==================== Notifications ====================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#667eea'};
        color: white;
        border-radius: 4px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==================== Close Modals on Escape ====================

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
        });
    }
});

// Close modal when clicking outside
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});
