// Admin panel
let allCategories = [];
let allProducts = [];
let editingCategory = null;
let editingProduct = null;

document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadProducts();

    document.getElementById('categoryForm').addEventListener('submit', handleCategorySubmit);
    document.getElementById('productForm').addEventListener('submit', handleProductSubmit);
});

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// Categories
function loadCategories() {
    allCategories = API.getCategories();
    renderCategories();
}

function renderCategories() {
    const list = document.getElementById('categoriesList');
    
    if (allCategories.length === 0) {
        list.innerHTML = '<p class="empty-cart">Kategoriyalar yo\'q</p>';
        return;
    }

    list.innerHTML = allCategories.map(category => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h3>${category.name}</h3>
                <p>${category.description || ''}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-sm" onclick="editCategory('${category.id}')">Tahrirlash</button>
                <button class="btn btn-danger btn-sm" onclick="deleteCategory('${category.id}')">O'chirish</button>
            </div>
        </div>
    `).join('');
}

function openCategoryDialog() {
    editingCategory = null;
    document.getElementById('categoryDialogTitle').textContent = 'Yangi kategoriya';
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryDialog').classList.add('active');
}

function closeCategoryDialog() {
    document.getElementById('categoryDialog').classList.remove('active');
    editingCategory = null;
}

function editCategory(id) {
    editingCategory = allCategories.find(c => c.id === id);
    if (!editingCategory) return;

    document.getElementById('categoryDialogTitle').textContent = 'Kategoriyani tahrirlash';
    document.getElementById('categoryId').value = editingCategory.id;
    document.getElementById('categoryName').value = editingCategory.name;
    document.getElementById('categoryDescription').value = editingCategory.description || '';
    document.getElementById('categoryDialog').classList.add('active');
}

function deleteCategory(id) {
    if (confirm('Kategoriyani o\'chirishga ishonchingiz komilmi?')) {
        API.deleteCategory(id);
        showToast('Kategoriya o\'chirildi', 'success');
        loadCategories();
    }
}

function handleCategorySubmit(e) {
    e.preventDefault();

    const name = document.getElementById('categoryName').value.trim();
    const description = document.getElementById('categoryDescription').value.trim();

    if (editingCategory) {
        API.updateCategory(editingCategory.id, { name, description });
        showToast('Kategoriya yangilandi!', 'success');
    } else {
        API.createCategory({ name, description });
        showToast('Kategoriya qo\'shildi!', 'success');
    }

    closeCategoryDialog();
    loadCategories();
    loadProducts(); // Reload to update product categories
}

// Products
function loadProducts() {
    allProducts = API.getProducts();
    renderProducts();
    updateProductCategorySelect();
}

function renderProducts() {
    const list = document.getElementById('productsList');
    
    if (allProducts.length === 0) {
        list.innerHTML = '<p class="empty-cart">Mahsulotlar yo\'q</p>';
        return;
    }

    list.innerHTML = allProducts.map(product => {
        const category = allCategories.find(c => c.id === product.categoryId);
        return `
            <div class="admin-item">
                <div class="admin-item-info">
                    <h3>${product.name}</h3>
                    <p>${product.description || ''}</p>
                    <p><strong>${formatPrice(product.price)}</strong> - ${category ? category.name : 'Noma\'lum'}</p>
                    <span class="badge ${product.available ? 'badge-success' : 'badge-danger'}">
                        ${product.available ? 'Mavjud' : 'Tugagan'}
                    </span>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-secondary btn-sm" onclick="editProduct('${product.id}')">Tahrirlash</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteProduct('${product.id}')">O'chirish</button>
                </div>
            </div>
        `;
    }).join('');
}

function updateProductCategorySelect() {
    const select = document.getElementById('productCategory');
    select.innerHTML = '<option value="">Tanlang</option>';
    
    allCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        select.appendChild(option);
    });
}

function openProductDialog() {
    editingProduct = null;
    document.getElementById('productDialogTitle').textContent = 'Yangi mahsulot';
    document.getElementById('productForm').reset();
    document.getElementById('productAvailable').checked = true;
    document.getElementById('productDialog').classList.add('active');
}

function closeProductDialog() {
    document.getElementById('productDialog').classList.remove('active');
    editingProduct = null;
}

function editProduct(id) {
    editingProduct = allProducts.find(p => p.id === id);
    if (!editingProduct) return;

    document.getElementById('productDialogTitle').textContent = 'Mahsulotni tahrirlash';
    document.getElementById('productId').value = editingProduct.id;
    document.getElementById('productName').value = editingProduct.name;
    document.getElementById('productDescription').value = editingProduct.description || '';
    document.getElementById('productPrice').value = editingProduct.price;
    document.getElementById('productCategory').value = editingProduct.categoryId;
    document.getElementById('productAvailable').checked = editingProduct.available;
    document.getElementById('productDialog').classList.add('active');
}

function deleteProduct(id) {
    if (confirm('Mahsulotni o\'chirishga ishonchingiz komilmi?')) {
        API.deleteProduct(id);
        showToast('Mahsulot o\'chirildi', 'success');
        loadProducts();
    }
}

function handleProductSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('productName').value.trim();
    const description = document.getElementById('productDescription').value.trim();
    const price = parseInt(document.getElementById('productPrice').value);
    const categoryId = document.getElementById('productCategory').value;
    const available = document.getElementById('productAvailable').checked;

    if (!categoryId) {
        showToast('Iltimos, kategoriya tanlang', 'error');
        return;
    }

    const productData = { name, description, price, categoryId, available };

    if (editingProduct) {
        API.updateProduct(editingProduct.id, productData);
        showToast('Mahsulot yangilandi!', 'success');
    } else {
        API.createProduct(productData);
        showToast('Mahsulot qo\'shildi!', 'success');
    }

    closeProductDialog();
    loadProducts();
}