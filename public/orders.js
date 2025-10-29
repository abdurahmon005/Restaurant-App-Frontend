// Orders page
let allProducts = [];
let allCategories = [];
let allCustomers = [];
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    loadCustomers();
    loadCategories();
    loadProducts();

    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
    document.getElementById('submitOrder').addEventListener('click', submitOrder);
});

function loadCustomers() {
    allCustomers = API.getCustomers();
    const select = document.getElementById('customerSelect');
    
    allCustomers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.id;
        option.textContent = customer.name;
        select.appendChild(option);
    });
}

function loadCategories() {
    allCategories = API.getCategories();
    const select = document.getElementById('categoryFilter');
    
    allCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        select.appendChild(option);
    });
}

function loadProducts() {
    allProducts = API.getProducts().filter(p => p.available);
    renderProducts(allProducts);
}

function filterProducts() {
    const categoryId = document.getElementById('categoryFilter').value;
    const filtered = categoryId 
        ? allProducts.filter(p => p.categoryId === categoryId)
        : allProducts;
    renderProducts(filtered);
}

function renderProducts(products) {
    const list = document.getElementById('productsList');
    
    if (products.length === 0) {
        list.innerHTML = '<p class="empty-cart">Mahsulot topilmadi</p>';
        return;
    }

    list.innerHTML = products.map(product => `
        <div class="product-item" onclick="addToCart('${product.id}')">
            <div class="product-item-info">
                <h4>${product.name}</h4>
                <p>${product.description || ''}</p>
            </div>
            <div class="product-item-price">${formatPrice(product.price)}</div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    renderCart();
    updateSubmitButton();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.productId === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.productId !== productId);
    }

    renderCart();
    updateSubmitButton();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.productId !== productId);
    renderCart();
    updateSubmitButton();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Savat bo\'sh</p>';
        cartTotal.textContent = '0 so\'m';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)} × ${item.quantity}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', -1)">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', 1)">+</button>
                <button class="btn-danger btn-sm" onclick="removeFromCart('${item.productId}')">×</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
}

function updateSubmitButton() {
    const tableNumber = document.getElementById('tableNumber').value;
    const customerId = document.getElementById('customerSelect').value;
    const submitBtn = document.getElementById('submitOrder');
    
    submitBtn.disabled = !tableNumber || !customerId || cart.length === 0;
}

function submitOrder() {
    const tableNumber = parseInt(document.getElementById('tableNumber').value);
    const customerId = document.getElementById('customerSelect').value;

    if (!tableNumber || !customerId || cart.length === 0) {
        showToast('Iltimos, barcha maydonlarni to\'ldiring', 'error');
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = {
        tableNumber,
        customerId,
        items: cart.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
        })),
        status: 'pending',
        totalAmount
    };

    API.createOrder(order);
    showToast('Buyurtma muvaffaqiyatli qo\'shildi!', 'success');

    // Reset form
    document.getElementById('tableNumber').value = '';
    document.getElementById('customerSelect').value = '';
    cart = [];
    renderCart();
    updateSubmitButton();
}

// Update button state when inputs change
document.getElementById('tableNumber').addEventListener('input', updateSubmitButton);
document.getElementById('customerSelect').addEventListener('change', updateSubmitButton);