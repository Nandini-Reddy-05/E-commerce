const products = [
    { id: 1, name: "Burger", price: 120, category: "Fast Food" },
    { id: 2, name: "Pizza", price: 250, category: "Fast Food" },
    { id: 3, name: "Apple", price: 40, category: "Fruits" },
    { id: 4, name: "Banana", price: 30, category: "Fruits" },
    { id: 5, name: "Orange Juice", price: 80, category: "Drinks" },
    { id: 6, name: "Cold Coffee", price: 100, category: "Drinks" }
];

let cart = JSON.parse(localStorage.getItem("foodCart")) || [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

function displayProducts(list) {
    productsDiv.innerHTML = "";
    list.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsDiv.appendChild(div);
    });
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);
    if (item) {
        item.qty++;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
}

function updateCart() {
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            ${item.name} (x${item.qty}) - ₹${item.price * item.qty}
            <button class="remove" onclick="removeFromCart(${index})">X</button>
        `;
        cartDiv.appendChild(div);
    });

    totalSpan.textContent = total;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

    localStorage.setItem("foodCart", JSON.stringify(cart));
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

displayProducts(products);
updateCart();
