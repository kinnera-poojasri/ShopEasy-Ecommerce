const products = [
    {id: 1, name: "Smart Watch", price: 1200, category: "Electronics", emoji: "⌚"},
    {id: 2, name: "Headphones", price: 800, category: "Electronics", emoji: "🎧"},
    {id: 3, name: "Shoes", price: 1500, category: "Fashion", emoji: "👟"},
    {id: 4, name: "Backpack", price: 650, category: "Fashion", emoji: "🎒"},
    {id: 5, name: "Sunglasses", price: 400, category: "Accessories", emoji: "🕶️"},
    {id: 6, name: "Water Bottle", price: 250, category: "Lifestyle", emoji: "🧴"},
    {id: 7, name: "Notebook", price: 120, category: "Stationery", emoji: "📓"},
    {id: 8, name: "Desk Lamp", price: 650, category: "Home", emoji: "💡"}
];

let cart = {};

function money(amount) {
    return "₹" + amount;
}

function renderProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <div class="emoji">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <h3>${money(product.price)}</h3>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
}

function totals() {
    let total = 0;

    Object.keys(cart).forEach(id => {
        const p = products.find(x => x.id === Number(id));
        total += p.price * cart[id];
    });

    return total;
}

function renderCart() {
    const container = document.getElementById("cart");

    if (Object.keys(cart).length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        container.innerHTML = Object.keys(cart).map(id => {
            const p = products.find(x => x.id === Number(id));

            return `
                <p>
                    ${p.name} × ${cart[id]} = ${money(p.price * cart[id])}
                    <button onclick="removeFromCart(${id})">Remove</button>
                </p>
            `;
        }).join("");
    }

    document.getElementById("final-total").textContent =
        "Total: " + money(totals());
}

function removeFromCart(id) {
    delete cart[id];
    renderCart();
}

function checkout() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty! Add products first.");
        return;
    }

    alert("Order placed successfully! Total: " + money(totals()));

    cart = {};
    renderCart();
}

renderProducts();
renderCart();
           
