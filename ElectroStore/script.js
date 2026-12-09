
// ==========================================
// ELECTROSTORE - PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1613629758552-443027994609?auto=format&fit=crop&w=900&q=85",
        description: "Enjoy high-quality sound with comfortable wireless headphones.",
        specs: ["Bluetooth Connectivity", "Noise Isolation", "Long Battery Life"]
    },
    {
        id: 2,
        name: "Smartphone",
        price: 14999,
        category: "Smartphones",
        image: "https://images.unsplash.com/photo-1557363339-e4ea35792896?auto=format&fit=crop&w=900&q=85",
        description: "A powerful smartphone for everyday use and entertainment.",
        specs: ["128GB Storage", "6GB RAM", "High Resolution Camera"]
    },
    {
        id: 3,
        name: "Smartwatch",
        price: 2499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?auto=format&fit=crop&w=900&q=85",
        description: "Track your daily activities with this stylish smartwatch.",
        specs: ["Fitness Tracking", "Heart Rate Monitor", "Water Resistant"]
    },
    {
        id: 4,
        name: "Laptop",
        price: 49999,
        category: "Laptops",
        image: "https://images.unsplash.com/photo-1645306757038-687e7754c7e0?auto=format&fit=crop&w=900&q=85",
        description: "A reliable laptop for work, study, and entertainment.",
        specs: ["8GB RAM", "512GB SSD", "Full HD Display"]
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 1499,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1530168256612-5d1ef69b7e2b?auto=format&fit=crop&w=900&q=85",
        description: "Enjoy your favourite music with powerful portable sound.",
        specs: ["Bluetooth", "Portable Design", "Rechargeable Battery"]
    },
    {
        id: 6,
        name: "Gaming Mouse",
        price: 899,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1627850743564-20d3c0125ea8?auto=format&fit=crop&w=900&q=85",
        description: "A responsive gaming mouse designed for comfortable gaming.",
        specs: ["Adjustable DPI", "RGB Lighting", "Ergonomic Design"]
    },
    {
        id: 7,
        name: "Gaming Laptop",
        price: 69999,
        category: "Laptops",
        image: "https://images.unsplash.com/photo-1542393545-10f5cde2c810?auto=format&fit=crop&w=900&q=85",
        description: "A powerful laptop for gaming and demanding applications.",
        specs: ["16GB RAM", "Dedicated Graphics", "512GB SSD"]
    },
    {
        id: 8,
        name: "Android Phone",
        price: 11999,
        category: "Smartphones",
        image: "https://images.unsplash.com/photo-1585060514873-fe2710180762?auto=format&fit=crop&w=900&q=85",
        description: "An affordable Android phone with useful everyday features.",
        specs: ["128GB Storage", "6GB RAM", "Large Display"]
    }
];


// ==========================================
// CART DATA
// ==========================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!Array.isArray(cart)) cart = [];
} catch (error) {
    cart = [];
}
cart = cart.filter(item => item && typeof item.name === "string" && Number.isFinite(Number(item.price)) && Number(item.price) >= 0 && Number.isFinite(Number(item.quantity)) && Number(item.quantity) > 0)
    .map(item => ({ ...item, price: Number(item.price), quantity: Math.floor(Number(item.quantity)) }));

let selectedCategory = "All";
let selectedQuantity = 1;


// ==========================================
// COMMON FUNCTIONS
// ==========================================

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

function showToast(message) {
    let toast = document.querySelector(".toast-notification");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast-notification";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(window.electroStoreToastTimer);
    window.electroStoreToastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function saveCart() {
    try {
        localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
        showToast("Cart changes are available until this page is closed");
    }
    updateCart();
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        return total + Number(item.price) * Number(item.quantity);
    }, 0);
}

function getCartCount() {
    return cart.reduce((total, item) => {
        return total + Number(item.quantity);
    }, 0);
}

function updateCart() {
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = getCartCount();
    }

    // Supports the original homepage cart section, if present.
    const oldCartItems = document.getElementById("cart-items");
    const oldTotal = document.getElementById("total");

    if (oldCartItems) {
        oldCartItems.innerHTML = "";

        if (cart.length === 0) {
            oldCartItems.textContent = "Your cart is empty.";
        }

        cart.forEach((item, index) => {
            const div = document.createElement("div");
            div.className = "cart-item";

            const name = document.createElement("span");
            name.textContent =
                `${item.name} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}`;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.onclick = () => removeItem(index);

            div.append(name, removeButton);
            oldCartItems.appendChild(div);
        });
    }

    if (oldTotal) {
        oldTotal.textContent = "Total: " + formatPrice(getCartTotal());
    }
}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(name, price, productId = null) {
    const existingItem = cart.find(item => {
        if (productId !== null && item.productId !== undefined) {
            return Number(item.productId) === Number(productId);
        }
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId: productId,
            name: name,
            price: Number(price),
            image: (products.find(item => item.id === Number(productId)) || {}).image || "",
            quantity: 1
        });
    }

    saveCart();
    showToast(name + " added to your cart");
}

function removeItem(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);
    saveCart();

    if (document.getElementById("cart-page-items")) {
        renderCartPage();
    }

    if (document.getElementById("checkout-items")) {
        renderCheckoutPage();
    }
}

function changeCartQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    if (document.getElementById("cart-page-items")) {
        renderCartPage();
    }

    if (document.getElementById("checkout-items")) {
        renderCheckoutPage();
    }
}

function clearCart() {
    if (cart.length === 0) {
        showToast("Your cart is already empty");
        return;
    }

    cart = [];
    saveCart();
    if (document.getElementById("cart-page-items")) renderCartPage();
    if (document.getElementById("checkout-items")) renderCheckoutPage();
    showToast("Your cart has been cleared");
}

function showCart() {
    window.location.href = "cart.html";
}


// ==========================================
// HOMEPAGE PRODUCT DISPLAY
// ==========================================

function displayProducts(list) {
    const container = document.getElementById("product-container");
    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";
        image.decoding = "async";
        image.onclick = () => openProduct(product.id);

        const name = document.createElement("h3");
        name.textContent = product.name;
        name.onclick = () => openProduct(product.id);
        name.style.cursor = "pointer";

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        const addButton = document.createElement("button");
        addButton.textContent = "Add to Cart";
        addButton.onclick = () => {
            addToCart(product.name, product.price, product.id);
        };

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";
        detailsButton.onclick = () => openProduct(product.id);

        card.append(image, name, price, addButton, detailsButton);
        container.appendChild(card);
    });
}

function filterCategory(category) {
    selectedCategory = category;
    document.querySelectorAll(".categories button").forEach(button => {
        const label = category === "All" ? "All Products" : category;
        const isActive = button.textContent.trim() === label;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    filterProducts();
}

function filterProducts() {
    const searchInput = document.getElementById("searchInput");
    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let filtered = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    filtered = sortProducts(filtered);
    displayProducts(filtered);
}

function sortProducts(list) {
    const sortElement = document.getElementById("sortPrice");
    if (!sortElement) return list;

    const sorted = [...list];

    if (sortElement.value === "low-high") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortElement.value === "high-low") {
        sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
}


// ==========================================
// PRODUCT DETAILS PAGE
// ==========================================

function openProduct(id) {
    window.location.href = "product.html?id=" + id;
}

function changeQuantity(value) {
    selectedQuantity += value;

    if (selectedQuantity < 1) {
        selectedQuantity = 1;
    }

    const quantityElement = document.getElementById("quantity");

    if (quantityElement) {
        quantityElement.textContent = selectedQuantity;
    }
}

function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);

    if (!product) {
        const nameElement = document.getElementById("detail-name");
        if (nameElement) nameElement.textContent = "Product not found";
        return;
    }

    const image = document.getElementById("detail-image");
    const name = document.getElementById("detail-name");
    const price = document.getElementById("detail-price");
    const category = document.getElementById("detail-category");
    const description = document.getElementById("detail-description");
    const specs = document.getElementById("detail-specs");

    if (image) {
        image.src = product.image;
        image.alt = product.name;
    }

    if (name) name.textContent = product.name;
    if (price) price.textContent = formatPrice(product.price);
    if (category) category.textContent = product.category;
    if (description) description.textContent = product.description;

    if (specs) {
        specs.innerHTML = "";

        product.specs.forEach(spec => {
            const li = document.createElement("li");
            li.textContent = spec;
            specs.appendChild(li);
        });
    }

    selectedQuantity = 1;

    const quantityElement = document.getElementById("quantity");
    if (quantityElement) quantityElement.textContent = selectedQuantity;
}

function addDetailToCart() {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);

    if (!product) {
        showToast("This product could not be found");
        return;
    }

    const existingItem = cart.find(item =>
        Number(item.productId) === product.id
    );

    if (existingItem) {
        existingItem.quantity += selectedQuantity;
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: selectedQuantity
        });
    }

    saveCart();
    showToast(product.name + " added to your cart");
}


// ==========================================
// CART PAGE
// ==========================================

function renderCartPage() {
    const container = document.getElementById("cart-page-items");
    if (!container) return;

    container.innerHTML = "";

    const checkoutButton = document.getElementById("checkout-btn");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <h2>Your cart is empty 🛒</h2>
                <p>Add some products to continue shopping.</p>
                <a href="index.html" class="primary-btn">Shop Now</a>
            </div>
        `;

        if (checkoutButton) checkoutButton.disabled = true;
    } else {
        if (checkoutButton) checkoutButton.disabled = false;

        cart.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "cart-page-item";

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const product = products.find(product => product.id === Number(item.productId));
            const image = document.createElement("img");
            image.className = "cart-product-image";
            image.src = item.image || (product ? product.image : "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85");
            image.alt = item.name;

            const name = document.createElement("h3");
            name.textContent = item.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(item.price) + " each";

            const subtotal = document.createElement("strong");
            subtotal.textContent =
                "Subtotal: " + formatPrice(item.price * item.quantity);

            info.append(name, price, subtotal);

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const decrease = document.createElement("button");
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", "Decrease quantity");
            decrease.onclick = () => changeCartQuantity(index, -1);

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increase = document.createElement("button");
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Increase quantity");
            increase.onclick = () => changeCartQuantity(index, 1);

            const remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.className = "remove-btn";
            remove.onclick = () => removeItem(index);

            controls.append(decrease, quantity, increase, remove);
            row.append(image, info, controls);
            container.appendChild(row);
        });
    }

    const total = getCartTotal();

    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-page-total");

    if (subtotalElement) subtotalElement.textContent = formatPrice(total);
    if (totalElement) totalElement.textContent = formatPrice(total);

    updateCart();
}

function renderCheckoutPage() {
    const itemsContainer = document.getElementById("checkout-items");
    const checkoutContent = document.getElementById("checkout-content");
    const emptyMessage = document.getElementById("checkout-empty");
    const totalElement = document.getElementById("checkout-total");
    if (!itemsContainer || !checkoutContent || !emptyMessage || !totalElement) return;

    const isEmpty = cart.length === 0;
    checkoutContent.hidden = isEmpty;
    emptyMessage.hidden = !isEmpty;
    itemsContainer.replaceChildren();

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "summary-line";
        const name = document.createElement("span");
        name.textContent = `${item.name} × ${item.quantity}`;
        const price = document.createElement("span");
        price.textContent = formatPrice(item.price * item.quantity);
        row.append(name, price);
        itemsContainer.appendChild(row);
    });
    totalElement.textContent = formatPrice(getCartTotal());
}

function goToCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty");
        return;
    }

    window.location.href = "checkout.html";
}


function confirmOrder() {
    if (cart.length === 0) {
        showToast("Your cart is empty");
        return;
    }

    const method = document.querySelector('input[name="payment-method"]:checked');
    if (!method) {
        showToast("Choose a payment method to continue");
        return;
    }

    const order = {
        orderNumber: "ES" + Date.now().toString().slice(-8),
        paymentMethod: method.value,
        total: getCartTotal(),
        items: cart.map(item => ({ ...item })),
        date: new Date().toISOString()
    };
    try { localStorage.setItem("lastOrder", JSON.stringify(order)); } catch (error) { /* Receipt remains visible for this page session. */ }

    const confirmationNumber = document.getElementById("confirmation-number");
    const confirmationPayment = document.getElementById("confirmation-payment");
    const confirmationTotal = document.getElementById("confirmation-total");
    const confirmation = document.getElementById("order-confirmation");
    const checkoutContent = document.getElementById("checkout-content");
    if (!confirmationNumber || !confirmationPayment || !confirmationTotal || !confirmation || !checkoutContent) return;

    confirmationNumber.textContent = order.orderNumber;
    const isCod = order.paymentMethod === "Cash on Delivery";
    document.getElementById("confirmation-title").textContent = isCod ? "Order confirmed!" : "Payment successful!";
    confirmationPayment.textContent = isCod
        ? "Your order is confirmed. Payment is due when your order is delivered."
        : `Your payment of ${formatPrice(order.total)} via ${order.paymentMethod} was successful.`;
    confirmationTotal.textContent = formatPrice(order.total);

    const itemsContainer = document.getElementById("confirmation-items");
    itemsContainer.replaceChildren();
    order.items.forEach(item => {
        const row = document.createElement("div");
        row.className = "summary-line";
        const name = document.createElement("span");
        name.textContent = item.name + " × " + item.quantity;
        const price = document.createElement("span");
        price.textContent = formatPrice(item.price * item.quantity);
        row.append(name, price);
        itemsContainer.appendChild(row);
    });

    checkoutContent.hidden = true;
    confirmation.hidden = false;
    cart = [];
    saveCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
}


// ==========================================
// PAGE INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Homepage
    if (document.getElementById("product-container")) {
        filterCategory("All");
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    const sortSelect = document.getElementById("sortPrice");
    if (sortSelect) {
        sortSelect.addEventListener("change", filterProducts);
    }

    // Product details page
    if (document.getElementById("detail-name")) {
        loadProductDetails();
    }

    // Cart page
    if (document.getElementById("cart-page-items")) {
        renderCartPage();
    }

    // Checkout summary and confirmation
    if (document.getElementById("checkout-items")) {
        renderCheckoutPage();
        const confirmButton = document.getElementById("confirm-order");
        const paymentOptions = document.querySelectorAll('input[name="payment-method"]');
        if (confirmButton) {
            confirmButton.disabled = !document.querySelector('input[name="payment-method"]:checked');
            paymentOptions.forEach(option => {
                option.addEventListener("change", () => { confirmButton.disabled = false; });
            });
            confirmButton.addEventListener("click", confirmOrder);
        }
    }

    updateCart();
});
