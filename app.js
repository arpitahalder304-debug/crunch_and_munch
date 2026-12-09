
const foods = [
    { id: 1, name: "Classic Cheese Burger", price: 149, emoji: "🍔", description: "Juicy burger with melted cheese." },
    { id: 2, name: "Margherita Pizza", price: 249, emoji: "🍕", description: "Fresh pizza with mozzarella." },
    { id: 3, name: "Chicken Biryani", price: 199, emoji: "🍗", description: "Aromatic rice with spices." },
    { id: 4, name: "Creamy Pasta", price: 179, emoji: "🍝", description: "Rich and creamy Italian pasta." },
    { id: 5, name: "Chocolate Cake", price: 129, emoji: "🍰", description: "Soft chocolate dessert." },
    { id: 6, name: "Fresh Noodles", price: 139, emoji: "🍜", description: "Delicious stir-fried noodles." }
];

let cart = [];

const foodGrid = document.getElementById("food-grid");

foodGrid.innerHTML = foods.map(food => `
    <div class="food-card">
        <div class="food-image">${food.emoji}</div>
        <div class="food-info">
            <h3>${food.name}</h3>
            <p>${food.description}</p>
            <div class="food-bottom">
                <span class="price">₹${food.price}</span>
                <button class="add-btn" onclick="addToCart(${food.id})">
                    + Add
                </button>
            </div>
        </div>
    </div>
`).join("");

function addToCart(id) {
    const food = foods.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = total;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Add something delicious! 😋</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <p><strong>${item.emoji} ${item.name}</strong></p>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");
}

function removeFromCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing.quantity > 1) {
        existing.quantity--;
    } else {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some delicious food first.");
        return;
    }

    alert("Thank you for choosing Crunch & Munch! 🎉\nYour demo order has been placed.");

    cart = [];
    updateCart();
    toggleCart();
}

updateCart();
