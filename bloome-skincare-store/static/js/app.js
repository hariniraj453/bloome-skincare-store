const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
let products = [];
let cart = JSON.parse(localStorage.getItem("bloome-cart") || "[]");
let activeFilter = "All";

const money = amount => "₹" + amount.toLocaleString("en-IN");

async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    products = await response.json();
    renderProducts();
    renderCart();
  } catch (error) {
    grid.innerHTML = "<p>We couldn't load the collection. Please refresh the page.</p>";
  }
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const shown = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
  );
  grid.innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
        <div class="product-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
      </div>
    </article>`).join("") : "<p>No products found. Try another search ♡</p>";
}

function saveCart() {
  localStorage.setItem("bloome-cart", JSON.stringify(cart));
  renderCart();
}
function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty += 1;
  else cart.push({id, qty: 1});
  saveCart();
  showToast("A little blossom added to your bag ♡");
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  const cartItems = document.getElementById("cartItems");
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for a little blossom ♡</p>';
  } else {
    cartItems.innerHTML = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      if (!p) return "";
      return `<div class="cart-row"><img src="${p.image}" alt="">
        <div><h4>${p.name}</h4><small>${money(p.price)}</small>
          <div class="qty-controls"><button data-qty="${p.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div>
          <button class="remove-item" data-remove="${p.id}">Remove</button></div>
        <strong>${money(p.price * item.qty)}</strong></div>`;
    }).join("");
  }
  const total = cart.reduce((sum, item) => {
    const p = products.find(product => product.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  document.getElementById("cartTotal").textContent = money(total);
}
function showCart(open) {
  cartDrawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
}
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
document.querySelector(".filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  renderProducts();
});
searchInput.addEventListener("input", renderProducts);
document.getElementById("openCart").addEventListener("click", () => showCart(true));
document.getElementById("closeCart").addEventListener("click", () => showCart(false));
overlay.addEventListener("click", () => showCart(false));
document.getElementById("cartItems").addEventListener("click", e => {
  const qtyButton = e.target.closest("[data-qty]");
  const removeButton = e.target.closest("[data-remove]");
  if (qtyButton) {
    const item = cart.find(i => i.id === Number(qtyButton.dataset.qty));
    item.qty += Number(qtyButton.dataset.change);
    if (item.qty <= 0) cart = cart.filter(i => i.id !== item.id);
    saveCart();
  }
  if (removeButton) {
    cart = cart.filter(i => i.id !== Number(removeButton.dataset.remove));
    saveCart();
  }
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return showToast("Your bag is empty — find a favourite first ♡");
  showToast("Demo checkout only — payment is not enabled.");
});
document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("newsletterMessage").textContent = "Thank you for joining our little circle ♡";
  e.target.reset();
});
loadProducts();
