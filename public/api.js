// LocalStorage API - Restoran boshqaruv tizimi

const STORAGE_KEYS = {
    CATEGORIES: 'restaurant_categories',
    PRODUCTS: 'restaurant_products',
    CUSTOMERS: 'restaurant_customers',
    ORDERS: 'restaurant_orders',
    PAYMENTS: 'restaurant_payments',
};

// Initialize data
function initializeData() {
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        const initialCategories = [
            { id: '1', name: 'Asosiy taomlar', description: 'Sho\'rva, osh va boshqalar' },
            { id: '2', name: 'Salat va zakuska', description: 'Yangi salat va zakuskalar' },
            { id: '3', name: 'Ichimliklar', description: 'Issiq va sovuq ichimliklar' },
            { id: '4', name: 'Desert', description: 'Shirinlik va desert' },
        ];
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(initialCategories));
    }

    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        const initialProducts = [
            { id: '1', name: 'Palov', description: 'An\'anaviy o\'zbek palovi', price: 25000, categoryId: '1', available: true },
            { id: '2', name: 'Lag\'mon', description: 'Uy usulida tayyorlangan lag\'mon', price: 22000, categoryId: '1', available: true },
            { id: '3', name: 'Sho\'rva', description: 'Mol go\'shti sho\'rvasi', price: 18000, categoryId: '1', available: true },
            { id: '4', name: 'Achiq salat', description: 'Yangi sabzavot salati', price: 12000, categoryId: '2', available: true },
            { id: '5', name: 'Olivye', description: 'Klassik olivye salati', price: 15000, categoryId: '2', available: true },
            { id: '6', name: 'Choy', description: 'Kok choy', price: 3000, categoryId: '3', available: true },
            { id: '7', name: 'Qahva', description: 'Amerikano', price: 8000, categoryId: '3', available: true },
            { id: '8', name: 'Tiramisu', description: 'Italyan deserti', price: 20000, categoryId: '4', available: true },
        ];
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(initialProducts));
    }

    if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
        const initialCustomers = [
            { id: '1', name: 'Ahmed Karimov', phone: '+998901234567', email: 'ahmed@email.com', createdAt: '2024-01-15' },
            { id: '2', name: 'Malika Rakhimova', phone: '+998907654321', email: 'malika@email.com', createdAt: '2024-01-16' },
        ];
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(initialCustomers));
    }

    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
    }

    if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
        localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify([]));
    }
}

// Helper functions
function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function formatPrice(price) {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('uz-UZ');
}

// API Functions
const API = {
    // Categories
    getCategories: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || '[]');
    },

    createCategory: (category) => {
        const categories = API.getCategories();
        const newCategory = { ...category, id: generateId() };
        categories.push(newCategory);
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
        return newCategory;
    },

    updateCategory: (id, updates) => {
        const categories = API.getCategories();
        const index = categories.findIndex(c => c.id === id);
        if (index !== -1) {
            categories[index] = { ...categories[index], ...updates };
            localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
            return categories[index];
        }
        return null;
    },

    deleteCategory: (id) => {
        const categories = API.getCategories().filter(c => c.id !== id);
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    },

    // Products
    getProducts: (categoryId = null) => {
        const products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]');
        return categoryId ? products.filter(p => p.categoryId === categoryId) : products;
    },

    getProductById: (id) => {
        const products = API.getProducts();
        return products.find(p => p.id === id);
    },

    createProduct: (product) => {
        const products = API.getProducts();
        const newProduct = { ...product, id: generateId() };
        products.push(newProduct);
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
        return newProduct;
    },

    updateProduct: (id, updates) => {
        const products = API.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updates };
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
            return products[index];
        }
        return null;
    },

    deleteProduct: (id) => {
        const products = API.getProducts().filter(p => p.id !== id);
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    },

    // Customers
    getCustomers: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMERS) || '[]');
    },

    createCustomer: (customer) => {
        const customers = API.getCustomers();
        const newCustomer = {
            ...customer,
            id: generateId(),
            createdAt: new Date().toISOString().split('T')[0]
        };
        customers.push(newCustomer);
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
        return newCustomer;
    },

    // Orders
    getOrders: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    },

    createOrder: (order) => {
        const orders = API.getOrders();
        const newOrder = {
            ...order,
            id: generateId(),
            createdAt: new Date().toISOString()
        };
        orders.push(newOrder);
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        return newOrder;
    },

    updateOrderStatus: (id, status) => {
        const orders = API.getOrders();
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index].status = status;
            localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
            return orders[index];
        }
        return null;
    },

    // Payments
    getPayments: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
    },

    createPayment: (payment) => {
        const payments = API.getPayments();
        const newPayment = {
            ...payment,
            id: generateId(),
            createdAt: new Date().toISOString()
        };
        payments.push(newPayment);
        localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
        
        // Update order status
        if (payment.status === 'completed') {
            API.updateOrderStatus(payment.orderId, 'completed');
        }
        
        return newPayment;
    },

    // Statistics
    getStatistics: () => {
        const orders = API.getOrders();
        const payments = API.getPayments();
        const customers = API.getCustomers();
        const products = API.getProducts();

        const today = new Date().toISOString().split('T')[0];
        const todayPayments = payments.filter(p => 
            p.createdAt.split('T')[0] === today && p.status === 'completed'
        );

        const dailyRevenue = todayPayments.reduce((sum, p) => sum + p.amount, 0);
        const activeOrders = orders.filter(o => o.status !== 'completed').length;

        return {
            activeOrders,
            dailyRevenue,
            totalCustomers: customers.length,
            totalProducts: products.length,
        };
    }
};

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        setTimeout(() => {
            toast.className = 'toast';
        }, 3000);
    }
}

// Initialize on load
initializeData();