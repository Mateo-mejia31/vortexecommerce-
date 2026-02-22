
/* CARRITO  */
let cart = [];

/* Renderizar productos en el sidebar */
function updateCartUI() {
    const cartItemsDiv = document.getElementById("cart-items");
    const cartTotalSpan = document.getElementById("cart-total");

    cartItemsDiv.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    itemDiv.innerHTML = `
        <p>${item.name}</p>
        <p>${item.price}</p>
        <button class="remove-btn" data-index="${index}">X</button>
    `;

    cartItemsDiv.appendChild(itemDiv);

    total += item.numericPrice;
        });

    cartTotalSpan.textContent = `$${total.toLocaleString("es-CO")}`;

  // Eliminar producto
    document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        updateCartUI();
    });
    });
}

/* Sidebar del carrito */
function initCartSidebar() {
    const openBtn = document.getElementById("open-cart");
    const closeBtn = document.getElementById("close-cart");
    const sidebar = document.getElementById("cart-sidebar");

    openBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    });

    closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    });
}

/*Agregar productos al carrito */
function initCartSystem() {
    const buttons = document.querySelectorAll(".product-card button");

    buttons.forEach(button => {
    button.addEventListener("click", event => {
        const card = event.target.closest(".product-card");
        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector("p").textContent;

        const numericPrice = parseInt(priceText.replace(/[^0-9]/g, ""));

        const product = { name, price: priceText, numericPrice };
        cart.push(product);

        updateCartUI();
        showToast(`${name} agregado al carrito`);
    });
    });
}

/* Buscador*/
function initSearchBar() {
    const input = document.querySelector(".search-bar input");
    const button = document.querySelector(".search-bar button");
    const products = document.querySelectorAll(".product-card");

    button.addEventListener("click", () => {
    const query = input.value.toLowerCase();

    products.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = title.includes(query) ? "block" : "none";
    });
    });
}

/* Toast  */
function showToast(message) {
    let toast = document.createElement("div");

    toast.textContent = message;
    toast.className = "toast-message";

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#10b981";
    toast.style.color = "white";
    toast.style.padding = "10px 15px";
    toast.style.borderRadius = "6px";
    toast.style.transition = "opacity .3s";
    toast.style.opacity = "0";

    document.body.appendChild(toast);

    setTimeout(() => (toast.style.opacity = "1"), 50);
    setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
    }, 2000);
}

/*Inicialización */
document.addEventListener("DOMContentLoaded", () => {
    initSearchBar();
    initCartSystem();
    initCartSidebar();
});
