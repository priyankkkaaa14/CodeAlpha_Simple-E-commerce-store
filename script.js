
const products = [
    {
        id: 1,
        name: "Stylish Pink Handbag",
        category: "Fashion",
        price: 1299,
        oldPrice: 1799,
        rating: 4.8,
        discount: 28,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        oldPrice: 2499,
        rating: 4.6,
        discount: 20,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Beauty Makeup Kit",
        category: "Beauty",
        price: 899,
        oldPrice: 1199,
        rating: 4.5,
        discount: 25,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    },
    {
        id: 4,
        name: "Elegant Sunglasses",
        category: "Accessories",
        price: 699,
        oldPrice: 999,
        rating: 4.7,
        discount: 30,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 5,
        name: "Casual Sneakers",
        category: "Fashion",
        price: 1599,
        oldPrice: 1999,
        rating: 4.9,
        discount: 20,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 6,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        oldPrice: 2999,
        rating: 4.6,
        discount: 17,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 7,
        name: "Skincare Essentials",
        category: "Beauty",
        price: 1099,
        oldPrice: 1499,
        rating: 4.8,
        discount: 27,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 8,
        name: "Cute Shoulder Bag",
        category: "Accessories",
        price: 999,
        oldPrice: 1399,
        rating: 4.7,
        discount: 29,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
    }
];

// SAVE CART AND WISHLIST

function loadData(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

let cart = loadData("shoporaCart", []);
let wishlist = new Set(loadData("shoporaWishlist", []));

function saveData() {
    localStorage.setItem("shoporaCart", JSON.stringify(cart));
    localStorage.setItem(
        "shoporaWishlist",
        JSON.stringify([...wishlist])
    );
}

// DISPLAY PRODUCTS

function displayProducts(items) {
    const productList = document.getElementById("product-list");

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    productList.innerHTML = items.map(product => `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">

                <span class="discount-badge">
                    ${product.discount}% OFF
                </span>

                <button class="wishlist-btn"
                    onclick="toggleWishlist(${product.id})">
                    ${wishlist.has(product.id) ? "❤️" : "🤍"}
                </button>
            </div>

            <h3>${product.name}</h3>

            <div class="rating">
                ⭐ ${product.rating}
            </div>

            <p>
                ₹${product.price}
                <del>₹${product.oldPrice}</del>
            </p>

            <button onclick="addToCart(${product.id})">
                🛒 Add to Cart
            </button>

        </div>
    `).join("");
}

// ADD TO CART

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    saveData();
    updateCart();
}

// WISHLIST

function toggleWishlist(id) {
    if (wishlist.has(id)) {
        wishlist.delete(id);
    } else {
        wishlist.add(id);
    }

    saveData();
    displayProducts(getVisibleProducts());
}

// GET CURRENT PRODUCTS

let currentCategory = "All";

function getVisibleProducts() {
    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    return products.filter(product => {
        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        return categoryMatch && searchMatch;
    });
}

// UPDATE CART

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let count = 0;
    let total = 0;

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty!";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <span>${item.name}</span>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>

            <strong>
                ₹${(item.price * item.quantity).toLocaleString("en-IN")}
            </strong>

            <button class="remove-btn"
                onclick="removeFromCart(${item.id})">
                Remove
            </button>

        </div>
    `).join("");
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveData();
    updateCart();
}

// REMOVE PRODUCT

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveData();
    updateCart();
}

// FILTER CATEGORY

function filterProducts(category) {
    currentCategory = category;
    displayProducts(getVisibleProducts());

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// SEARCH

function searchProducts() {
    displayProducts(getVisibleProducts());
}

// OPEN CART

function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// INITIAL DISPLAY

displayProducts(products);
updateCart();
