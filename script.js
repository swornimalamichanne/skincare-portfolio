// Interactive Category Filtering Function
function filterCategory(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        // Capture specific element custom data attributes
        const productCategory = product.getAttribute('data-category');
        
        if (category === 'all' || productCategory === category) {
            product.style.display = 'block'; // Show matched item nodes
        } else {
            product.style.display = 'none';  // Hide mismatched item nodes
        }
    });

    // Dynamic Active Button Toggle Styling Look
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('btn-dark');
        btn.classList.add('btn-outline-dark');
    });
    
    // Highlight currently triggered action target
    event.target.classList.remove('btn-outline-dark');
    event.target.classList.add('btn-dark');
}

// User Cart Action Interactions
function addToCart(productName) {
    alert(`${productName} has been successfully added to your cart selection!`);
}