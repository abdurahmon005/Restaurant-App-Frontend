// Payments page
let allOrders = [];
let allCustomers = [];
let selectedOrder = null;

document.addEventListener('DOMContentLoaded', () => {
    loadCustomers();
    loadOrders();

    document.getElementById('orderSelect').addEventListener('change', handleOrderSelect);
    document.getElementById('submitPayment').addEventListener('click', submitPayment);
});

function loadCustomers() {
    allCustomers = API.getCustomers();
}

function loadOrders() {
    allOrders = API.getOrders().filter(o => o.status !== 'completed');
    renderOrderSelect();
    renderPendingOrders();
}

function renderOrderSelect() {
    const select = document.getElementById('orderSelect');
    select.innerHTML = '<option value="">Buyurtmani tanlang</option>';
    
    allOrders.forEach(order => {
        const customer = allCustomers.find(c => c.id === order.customerId);
        const option = document.createElement('option');
        option.value = order.id;
        option.textContent = `Stol ${order.tableNumber} - ${customer ? customer.name : 'Noma\'lum'} - ${formatPrice(order.totalAmount)}`;
        select.appendChild(option);
    });
}

function renderPendingOrders() {
    const list = document.getElementById('pendingOrdersList');
    
    if (allOrders.length === 0) {
        list.innerHTML = '<p class="empty-cart">To\'lanmagan buyurtmalar yo\'q</p>';
        return;
    }

    list.innerHTML = allOrders.map(order => {
        const customer = allCustomers.find(c => c.id === order.customerId);
        const products = API.getProducts();
        const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
        
        return `
            <div class="pending-order-card ${selectedOrder?.id === order.id ? 'selected' : ''}" 
                 onclick="selectOrderFromList('${order.id}')">
                <div class="order-card-header">
                    <h4>Stol ${order.tableNumber}</h4>
                    <span class="badge badge-secondary">${getStatusLabel(order.status)}</span>
                </div>
                <div class="order-card-info">
                    <div><strong>Mijoz:</strong> ${customer ? customer.name : 'Noma\'lum'}</div>
                    <div><strong>Mahsulotlar:</strong> ${itemsCount} dona</div>
                    <div><strong>Summa:</strong> ${formatPrice(order.totalAmount)}</div>
                    <div><strong>Sana:</strong> ${formatDate(order.createdAt)}</div>
                </div>
            </div>
        `;
    }).join('');
}

function getStatusLabel(status) {
    const labels = {
        'pending': 'Kutilmoqda',
        'preparing': 'Tayyorlanmoqda',
        'ready': 'Tayyor',
        'completed': 'Tugallangan'
    };
    return labels[status] || status;
}

function handleOrderSelect(e) {
    const orderId = e.target.value;
    if (!orderId) {
        selectedOrder = null;
        document.getElementById('orderSummary').style.display = 'none';
        document.getElementById('submitPayment').disabled = true;
        return;
    }

    selectedOrder = allOrders.find(o => o.id === orderId);
    if (selectedOrder) {
        displayOrderSummary(selectedOrder);
        document.getElementById('submitPayment').disabled = false;
    }
    renderPendingOrders();
}

function selectOrderFromList(orderId) {
    document.getElementById('orderSelect').value = orderId;
    handleOrderSelect({ target: { value: orderId } });
}

function displayOrderSummary(order) {
    const customer = allCustomers.find(c => c.id === order.customerId);
    const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById('summaryTable').textContent = order.tableNumber;
    document.getElementById('summaryCustomer').textContent = customer ? customer.name : 'Noma\'lum';
    document.getElementById('summaryItems').textContent = `${itemsCount} dona mahsulot`;
    document.getElementById('summaryTotal').textContent = formatPrice(order.totalAmount);
    document.getElementById('orderSummary').style.display = 'block';
}

function submitPayment() {
    if (!selectedOrder) {
        showToast('Iltimos, buyurtmani tanlang', 'error');
        return;
    }

    const paymentMethod = document.getElementById('paymentMethod').value;

    const payment = {
        orderId: selectedOrder.id,
        amount: selectedOrder.totalAmount,
        method: paymentMethod,
        status: 'completed'
    };

    API.createPayment(payment);
    showToast('To\'lov muvaffaqiyatli amalga oshirildi!', 'success');

    // Reset
    selectedOrder = null;
    document.getElementById('orderSelect').value = '';
    document.getElementById('paymentMethod').value = 'cash';
    document.getElementById('orderSummary').style.display = 'none';
    document.getElementById('submitPayment').disabled = true;
    
    loadOrders();
}