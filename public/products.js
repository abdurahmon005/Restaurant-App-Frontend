// Products page
let allProducts = [];
let allCategories = [];

document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadProducts();

    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
});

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
    allProducts = API.getProducts();
    renderProducts(allProducts);
}

function filterProducts() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const categoryId = document.getElementById('categoryFilter').value;

    let filtered = allProducts;

    if (categoryId) {
        filtered = filtered.filter(p => p.categoryId === categoryId);
    }

    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            (p.description && p.description.toLowerCase().includes(searchQuery))
        );
    }

    renderProducts(filtered);
}

function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    
    document.getElementById('totalCount').textContent = products.length;

    if (products.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    grid.innerHTML = products.map(product => {
        const category = allCategories.find(c => c.id === product.categoryId);
        return `
            <div class="product-card">
                <div class="product-header">
                    <h3>${product.name}</h3>
                    <span class="badge ${product.available ? 'badge-success' : 'badge-danger'}">
                        ${product.available ? 'Mavjud' : 'Tugagan'}
                    </span>
                </div>
                ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
                <div class="product-category">${category ? category.name : 'Noma\'lum'}</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="btn ${product.available ? 'btn-primary' : 'btn-secondary'}" 
                        ${!product.available ? 'disabled' : ''}>
                    ${product.available ? 'Buyurtmaga qo\'shish' : 'Mavjud emas'}
                </button>
            </div>
        `;
    }).join('');
}