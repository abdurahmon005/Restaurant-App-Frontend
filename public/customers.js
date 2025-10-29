// Customers page
let allCustomers = [];

document.addEventListener('DOMContentLoaded', () => {
    loadCustomers();

    document.getElementById('openDialog').addEventListener('click', openDialog);
    document.getElementById('customerForm').addEventListener('submit', handleSubmit);
});

function loadCustomers() {
    allCustomers = API.getCustomers();
    renderCustomers();
}

function renderCustomers() {
    const grid = document.getElementById('customersGrid');
    const emptyState = document.getElementById('emptyState');
    
    document.getElementById('totalCount').textContent = allCustomers.length;

    if (allCustomers.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    grid.innerHTML = allCustomers.map(customer => `
        <div class="customer-card">
            <div class="customer-header">
                <h3>${customer.name}</h3>
                <span class="badge badge-secondary">ID: ${customer.id}</span>
            </div>
            <div class="customer-info">
                ${customer.phone ? `
                    <div class="customer-info-row">
                        <span>📞</span>
                        <span>${customer.phone}</span>
                    </div>
                ` : ''}
                ${customer.email ? `
                    <div class="customer-info-row">
                        <span>✉️</span>
                        <span>${customer.email}</span>
                    </div>
                ` : ''}
                <div class="customer-info-row">
                    <span>📅</span>
                    <span>Qo'shilgan: ${formatDate(customer.createdAt)}</span>
                </div>
            </div>
            <div class="customer-footer">
                <button class="btn btn-secondary btn-block btn-sm">Mijoz ma'lumotlari</button>
            </div>
        </div>
    `).join('');
}

function openDialog() {
    document.getElementById('customerDialog').classList.add('active');
}

function closeDialog() {
    document.getElementById('customerDialog').classList.remove('active');
    document.getElementById('customerForm').reset();
    clearErrors();
}

function handleSubmit(e) {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const email = document.getElementById('customerEmail').value.trim();

    // Validation
    let hasError = false;

    if (!name) {
        document.getElementById('nameError').textContent = 'Ism majburiy';
        hasError = true;
    }

    if (phone && !/^\+998\d{9}$/.test(phone.replace(/\s/g, ''))) {
        document.getElementById('phoneError').textContent = 'Noto\'g\'ri telefon format (+998XXXXXXXXX)';
        hasError = true;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').textContent = 'Noto\'g\'ri email format';
        hasError = true;
    }

    if (hasError) return;

    // Create customer
    const customer = { name, phone, email };
    API.createCustomer(customer);
    showToast('Mijoz muvaffaqiyatli qo\'shildi!', 'success');
    
    closeDialog();
    loadCustomers();
}

function clearErrors() {
    document.getElementById('nameError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('emailError').textContent = '';
}