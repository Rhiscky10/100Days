// Sample data
const categories = [
    { name: 'Electronics', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=300', count: '1,200+ items' },
    { name: 'Fashion', image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=300', count: '800+ items' },
    { name: 'Home & Kitchen', image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=300', count: '600+ items' },
    { name: 'Beauty & Health', image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=300', count: '400+ items' },
    { name: 'Sports', image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300', count: '300+ items' },
    { name: 'Books', image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300', count: '500+ items' }
];

const products = [
    {
        id: '1',
        name: 'iPhone 14 Pro Max 256GB',
        price: 4500,
        originalPrice: 5000,
        image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        reviews: 324,
        category: 'Electronics',
        description: 'Latest iPhone with pro camera system and A16 Bionic chip. Includes all original accessories and 1-year warranty.',
        inStock: true
    },
    {
        id: '2',
        name: 'Samsung 65" QLED Smart TV',
        price: 2800,
        originalPrice: 3200,
        image: 'https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.6,
        reviews: 156,
        category: 'Electronics',
        description: 'Crystal clear 4K QLED display with smart features and voice control. Perfect for your living room entertainment.',
        inStock: true
    },
    {
        id: '3',
        name: 'Nike Air Force 1 Sneakers',
        price: 180,
        originalPrice: 220,
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.7,
        reviews: 892,
        category: 'Fashion',
        description: 'Classic Nike Air Force 1 in white leather. Comfortable and stylish for everyday wear.',
        inStock: true
    },
    {
        id: '4',
        name: 'MacBook Air M2 13-inch',
        price: 3200,
        originalPrice: 3500,
        image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.9,
        reviews: 267,
        category: 'Electronics',
        description: 'Powerful M2 chip, 8GB RAM, 256GB SSD. Perfect for work and creative projects. Includes original charger.',
        inStock: true
    },
    {
        id: '5',
        name: 'Sony WH-1000XM5 Headphones',
        price: 350,
        originalPrice: 400,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        reviews: 543,
        category: 'Electronics',
        description: 'Industry-leading noise cancellation with premium sound quality. 30-hour battery life.',
        inStock: false
    },
    {
        id: '6',
        name: 'Adidas Women\'s Running Shoes',
        price: 120,
        originalPrice: 150,
        image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.5,
        reviews: 428,
        category: 'Fashion',
        description: 'Comfortable running shoes with boost technology. Perfect for jogging and gym workouts.',
        inStock: true
    },
    {
        id: '7',
        name: 'KitchenAid Stand Mixer',
        price: 450,
        originalPrice: 500,
        image: 'https://images.pexels.com/photos/4099238/pexels-photo-4099238.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.9,
        reviews: 201,
        category: 'Home & Kitchen',
        description: 'Professional-grade stand mixer with multiple attachments. Perfect for baking enthusiasts.',
        inStock: true
    },
    {
        id: '8',
        name: 'Fitbit Charge 5 Fitness Tracker',
        price: 180,
        originalPrice: 200,
        image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.4,
        reviews: 712,
        category: 'Electronics',
        description: 'Advanced fitness tracker with GPS, heart rate monitoring, and sleep tracking features.',
        inStock: true
    },
    {
        id: '9',
        name: 'Dyson V15 Cordless Vacuum',
        price: 650,
        originalPrice: 750,
        image: 'https://images.pexels.com/photos/4239019/pexels-photo-4239019.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.7,
        reviews: 89,
        category: 'Home & Kitchen',
        description: 'Powerful cordless vacuum with laser dust detection and up to 60 minutes runtime.',
        inStock: true
    },
    {
        id: '10',
        name: 'Canon EOS R6 Camera',
        price: 2400,
        originalPrice: 2600,
        image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        reviews: 156,
        category: 'Electronics',
        description: 'Full-frame mirrorless camera with advanced autofocus and 4K video recording capabilities.',
        inStock: true
    },
    {
        id: '11',
        name: 'Levi\'s 501 Original Jeans',
        price: 85,
        originalPrice: 95,
        image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.6,
        reviews: 1203,
        category: 'Fashion',
        description: 'Classic straight-fit jeans in premium denim. Timeless style for casual wear.',
        inStock: true
    },
    {
        id: '12',
        name: 'Instant Pot Duo 7-in-1',
        price: 120,
        originalPrice: 140,
        image: 'https://images.pexels.com/photos/4198020/pexels-photo-4198020.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.7,
        reviews: 2834,
        category: 'Home & Kitchen',
        description: 'Multi-functional pressure cooker that replaces 7 kitchen appliances. Perfect for quick meals.',
        inStock: true
    }
];

// Global state
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProduct = null;
let filteredProducts = [...products];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    renderProducts();
    updateCartCount();
    showPage('home');
});

// Navigation functions
function showPage(pageId, data = null) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Handle page-specific logic
    switch(pageId) {
        case 'product':
            if (data) {
                currentProduct = data;
                renderProductPage();
            }
            break;
        case 'cart':
            renderCartPage();
            break;
        case 'checkout':
            renderCheckoutPage();
            break;
        case 'success':
            if (data) {
                renderSuccessPage(data);
            }
            break;
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Render functions
function renderCategories() {
    const categoryGrid = document.getElementById('categoryGrid');
    categoryGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')">
            <img src="${category.image}" alt="${category.name}">
            <div class="category-info">
                <h3>${category.name}</h3>
                <p>${category.count}</p>
            </div>
        </div>
    `).join('');
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = filteredProducts.slice(0, 8).map(product => {
        const discount = product.originalPrice ? 
            Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
        
        return `
            <div class="product-card" onclick="showProductDetail('${product.id}')">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : ''}
                    ${!product.inStock ? '<div class="out-of-stock">Out of Stock</div>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">
                            ${generateStars(product.rating)}
                        </div>
                        <span class="reviews">(${product.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="price-section">
                            <span class="current-price">₵${product.price}</span>
                            ${product.originalPrice ? `<span class="original-price">₵${product.originalPrice}</span>` : ''}
                        </div>
                        ${product.inStock ? 
                            `<button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${product.id}')">
                                <i class="fas fa-shopping-cart"></i>
                            </button>` : 
                            `<button class="add-to-cart-btn" disabled>
                                <i class="fas fa-shopping-cart"></i>
                            </button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderProductPage() {
    if (!currentProduct) return;
    
    const discount = currentProduct.originalPrice ? 
        Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100) : 0;
    
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 14);
    
    document.getElementById('productDetails').innerHTML = `
        <div class="product-detail">
            <div class="product-images">
                <div class="main-image">
                    <img src="${currentProduct.image}" alt="${currentProduct.name}">
                </div>
                <div class="thumbnail-images">
                    ${[1,2,3,4].map((_, index) => `
                        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="selectThumbnail(${index})">
                            <img src="${currentProduct.image}" alt="">
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="product-details">
                <div>
                    <h1 class="product-title">${currentProduct.name}</h1>
                    <p class="product-category">${currentProduct.category}</p>
                </div>
                
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(currentProduct.rating)}
                    </div>
                    <span class="reviews">(${currentProduct.reviews} reviews)</span>
                </div>
                
                <div class="product-price">
                    <span class="current-price">₵${currentProduct.price}</span>
                    ${currentProduct.originalPrice ? `<span class="original-price">₵${currentProduct.originalPrice}</span>` : ''}
                    ${discount > 0 ? `<span class="discount-badge">-${discount}% OFF</span>` : ''}
                </div>
                
                <p class="stock-status">In Stock</p>
                
                <p class="product-description">${currentProduct.description}</p>
                
                <div class="quantity-selector">
                    <span><strong>Quantity:</strong></span>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(-1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display" id="productQuantity">1</span>
                        <button class="quantity-btn" onclick="updateQuantity(1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button class="add-to-cart-btn" onclick="addToCartFromProduct()">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="buy-now-btn">Buy Now</button>
                </div>
                
                <div class="product-features">
                    <div class="feature-item">
                        <div class="feature-icon">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div class="feature-text">
                            <h4>Delivery within Accra</h4>
                            <p>Expected delivery: ${deliveryDate.toLocaleDateString()}</p>
                            <p>Delivery fee: ₵50</p>
                        </div>
                    </div>
                    
                    <div class="feature-item">
                        <div class="feature-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div class="feature-text">
                            <h4>Secure Payment</h4>
                            <p>Your payment information is protected</p>
                        </div>
                    </div>
                    
                    <div class="feature-item">
                        <div class="feature-icon">
                            <i class="fas fa-undo"></i>
                        </div>
                        <div class="feature-text">
                            <h4>Return Policy</h4>
                            <p>7-day return policy for unused items</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCartPage() {
    const cartContent = document.getElementById('cartContent');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <h1>Your Cart is Empty</h1>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <button class="cta-btn" onclick="showPage('home')">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;
    
    cartContent.innerHTML = `
        <h1 style="font-size: 32px; margin-bottom: 30px; color: #333;">Shopping Cart</h1>
        
        <div class="cart-content">
            <div class="cart-items">
                ${cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-details">
                            <h3 class="item-name">${item.name}</h3>
                            <p class="item-price">₵${item.price}</p>
                        </div>
                        <div class="item-actions">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span class="quantity-display">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <div class="item-total">₵${item.price * item.quantity}</div>
                            <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="cart-summary">
                <h2>Order Summary</h2>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₵${subtotal}</span>
                </div>
                <div class="summary-row">
                    <span>Delivery (Accra)</span>
                    <span>₵${deliveryFee}</span>
                </div>
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>₵${total}</span>
                </div>
                
                <div class="delivery-info">
                    <p><strong>Expected delivery:</strong> ${new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                </div>
                
                <button class="checkout-btn" onclick="showPage('checkout')">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;
}

function renderCheckoutPage() {
    if (cart.length === 0) {
        showPage('cart');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;
    const deliveryDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    
    document.getElementById('checkoutContent').innerHTML = `
        <h1 style="font-size: 32px; margin-bottom: 30px; color: #333;">Checkout</h1>
        
        <form class="checkout-form" onsubmit="processOrder(event)">
            <div class="form-sections">
                <div class="form-section">
                    <h2 class="section-title">
                        <i class="fas fa-envelope"></i>
                        Customer Information
                    </h2>
                    <div class="form-grid">
                        <div class="form-group">
                            <label>First Name *</label>
                            <input type="text" name="firstName" required>
                        </div>
                        <div class="form-group">
                            <label>Last Name *</label>
                            <input type="text" name="lastName" required>
                        </div>
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label>Phone Number *</label>
                            <input type="tel" name="phone" required>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h2 class="section-title">
                        <i class="fas fa-truck"></i>
                        Delivery Address
                    </h2>
                    <div class="form-grid">
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label>Street Address *</label>
                            <input type="text" name="address" placeholder="House number, street name" required>
                        </div>
                        <div class="form-group">
                            <label>City *</label>
                            <select name="city">
                                <option value="Accra">Accra</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Postal Code</label>
                            <input type="text" name="postalCode">
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h2 class="section-title">
                        <i class="fas fa-credit-card"></i>
                        Payment Method
                    </h2>
                    <div class="payment-options">
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="card" checked>
                            Credit/Debit Card
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="mobile">
                            Mobile Money
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="cash">
                            Cash on Delivery
                        </label>
                    </div>
                </div>
            </div>
            
            <div class="order-summary">
                <h2>Order Summary</h2>
                <div class="order-items">
                    ${cart.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="order-item-details">
                                <p class="order-item-name">${item.name}</p>
                                <p class="order-item-qty">Qty: ${item.quantity}</p>
                            </div>
                            <p class="order-item-price">₵${item.price * item.quantity}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₵${subtotal}</span>
                </div>
                <div class="summary-row">
                    <span>Delivery (Accra)</span>
                    <span>₵${deliveryFee}</span>
                </div>
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>₵${total}</span>
                </div>
                
                <div class="delivery-info">
                    <p><strong>Expected Delivery:</strong> ${deliveryDate.toLocaleDateString()}</p>
                    <p>You will receive an email confirmation and tracking details.</p>
                </div>
                
                <button type="submit" class="place-order-btn">Place Order</button>
            </div>
        </form>
    `;
}

function renderSuccessPage(orderDetails) {
    document.getElementById('successContent').innerHTML = `
        <div class="success-icon">
            <i class="fas fa-check-circle"></i>
        </div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your order. We'll process it and notify you via email.</p>
        
        <div class="order-details">
            <div class="details-grid">
                <div class="details-section">
                    <h3>Order Details</h3>
                    <p><strong>Order Number:</strong> ${orderDetails.orderNumber}</p>
                    <p><strong>Order Date:</strong> ${orderDetails.orderDate}</p>
                    <p><strong>Total:</strong> ₵${orderDetails.total}</p>
                    <p><strong>Expected Delivery:</strong> ${orderDetails.deliveryDate}</p>
                </div>
                
                <div class="details-section">
                    <h3>Delivery Address</h3>
                    <p><strong>Name:</strong> ${orderDetails.customer.firstName} ${orderDetails.customer.lastName}</p>
                    <p><strong>Email:</strong> ${orderDetails.customer.email}</p>
                    <p><strong>Phone:</strong> ${orderDetails.customer.phone}</p>
                    <p><strong>Address:</strong> ${orderDetails.customer.address}, ${orderDetails.customer.city}</p>
                </div>
            </div>
        </div>
        
        <div class="success-features">
            <div class="success-feature email">
                <i class="fas fa-envelope"></i>
                <h3>Email Sent</h3>
                <p>Order confirmation sent to the store owner for processing.</p>
            </div>
            
            <div class="success-feature delivery">
                <i class="fas fa-truck"></i>
                <h3>Personal Delivery</h3>
                <p>Your order will be personally delivered within 2 weeks.</p>
            </div>
            
            <div class="success-feature quality">
                <i class="fas fa-check-circle"></i>
                <h3>Quality Guaranteed</h3>
                <p>All products are carefully checked before delivery.</p>
            </div>
        </div>
        
        <div class="important-note">
            <p><strong>Important:</strong> You will be contacted within 24 hours to confirm your delivery details and arrange the specific delivery time within the 2-week window.</p>
        </div>
        
        <button class="continue-shopping-btn" onclick="showPage('home')">
            <i class="fas fa-arrow-left"></i>
            Continue Shopping
        </button>
    `;
}

// Utility functions
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star star filled"></i>';
        } else {
            stars += '<i class="fas fa-star star"></i>';
        }
    }
    return stars;
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showPage('product', product);
    }
}

function selectThumbnail(index) {
    document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

function updateQuantity(change) {
    const quantityDisplay = document.getElementById('productQuantity');
    let currentQuantity = parseInt(quantityDisplay.textContent);
    currentQuantity = Math.max(1, currentQuantity + change);
    quantityDisplay.textContent = currentQuantity;
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartStorage();
    updateCartCount();
    
    // Show feedback
    showNotification('Product added to cart!');
}

function addToCartFromProduct() {
    if (!currentProduct || !currentProduct.inStock) return;
    
    const quantity = parseInt(document.getElementById('productQuantity').textContent);
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity
        });
    }
    
    updateCartStorage();
    updateCartCount();
    
    showNotification(`${quantity} item(s) added to cart!`);
}

function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartStorage();
        updateCartCount();
        renderCartPage();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartStorage();
    updateCartCount();
    renderCartPage();
}

function updateCartStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Search and filter functions
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts();
}

function filterByCategory(category) {
    if (category === 'All') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    renderProducts();
    showPage('home');
}

// Mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Order processing
function processOrder(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const customerData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        postalCode: formData.get('postalCode'),
        paymentMethod: formData.get('paymentMethod')
    };
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;
    const deliveryDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    
    const orderDetails = {
        orderNumber: `GS${Date.now().toString().slice(-6)}`,
        items: [...cart],
        customer: customerData,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
        deliveryDate: deliveryDate.toLocaleDateString(),
        orderDate: new Date().toLocaleDateString()
    };
    
    // Simulate email sending (in real implementation, this would be sent to your email)
    console.log('New Order Received:', orderDetails);
    
    // Clear cart
    cart = [];
    updateCartStorage();
    updateCartCount();
    
    // Show success page
    showPage('success', orderDetails);
}

// Notification system
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Search on Enter key
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && event.target.id === 'searchInput') {
        searchProducts();
    }
});