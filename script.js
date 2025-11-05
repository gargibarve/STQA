// ----------------- PRODUCT DATA -----------------
const products = [
    {
        id: 1,
        name: "Men’s Shirt",
        price: 799,
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
        desc: "Classic cotton shirt for all occasions."
    },
    {
        id: 2,
        name: "Women's Bag",
        price: 1499,
        image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
        desc: "Trendy and durable leather handbag."
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 2299,
        image: "https://images.unsplash.com/photo-1593032465171-8c9f4c7b7f6f",
        desc: "Comfortable and lightweight sneakers."
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 3999,
        image: "https://images.unsplash.com/photo-1618354691417-1f61b5b1e5c2",
        desc: "Track your fitness and stay connected."
    },
    {
        id: 5,
        name: "Headphones",
        price: 1899,
        image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439",
        desc: "Wireless noise-cancelling headphones."
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 999,
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
        desc: "Stylish UV-protected sunglasses."
    }
];

// ----------------- DISPLAY PRODUCTS -----------------
if (document.getElementById("productList")) {
    const productList = document.getElementById("productList");
    products.forEach(p => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <span>₹${p.price}</span>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

// ----------------- ADD TO CART -----------------
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = products.find(p => p.id === id);
    let existing = cart.find(p => p.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        item.qty = 1;
        cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(item.name + " added to cart!");
}

// ----------------- DISPLAY CART -----------------
if (document.getElementById("cartContainer")) {
    const cartContainer = document.getElementById("cartContainer");
    const cartTotal = document.getElementById("cartTotal");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function renderCart() {
        cartContainer.innerHTML = "";
        let total = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = "<p>Your cart is empty!</p>";
            cartTotal.innerHTML = "";
            return;
        }

        cart.forEach((item, index) => {
            total += item.price * item.qty;
            cartContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <h4>${item.name} <br> Qty: ${item.qty}</h4>
                    <span>₹${item.price * item.qty}</span>
                    <button onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
        });

        cartTotal.innerHTML = `Total: ₹${total}`;
    }

    renderCart();

    // Remove item
    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    };

    // Checkout
    document.getElementById("checkoutBtn").addEventListener("click", () => {
        if (cart.length === 0) return alert("Your cart is empty!");
        alert("Checkout successful! Thank you for shopping.");
        localStorage.removeItem("cart");
        renderCart();
    });
}
