// Dashboard page
document.addEventListener('DOMContentLoaded', () => {
    loadStatistics();
});

function loadStatistics() {
    const stats = API.getStatistics();
    
    document.getElementById('activeOrders').textContent = stats.activeOrders;
    document.getElementById('dailyRevenue').textContent = formatPrice(stats.dailyRevenue);
    document.getElementById('totalCustomers').textContent = stats.totalCustomers;
    document.getElementById('totalProducts').textContent = stats.totalProducts;
}