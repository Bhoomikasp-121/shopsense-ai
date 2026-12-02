const products = [
  { id: 1, name: "Acer Aspire 5 Laptop", price: 54999, category: "laptops" },
  { id: 2, name: "Lenovo IdeaPad Slim 3", price: 47990, category: "laptops" },
  { id: 3, name: "Boat Rockerz 450", price: 1499, category: "audio" },
  { id: 4, name: "Sony WH-CH520", price: 3990, category: "audio" },
  { id: 5, name: "Logitech M331 Mouse", price: 899, category: "accessories" },
  { id: 6, name: "Portronics Keyboard", price: 1299, category: "accessories" },
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const status = document.querySelector("#status");
const cartCountEl = document.querySelector("#cart-count");
const cartTotalEl = document.querySelector("#cart-total");

let cart = [];

const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

function renderProducts(list) {
  grid.innerHTML = list
    .map(
      ({ id, name, price, category }) => `
      <article class="card">
        <span class="category">${category}</span>
        <h2>${name}</h2>
        <p class="price">${formatPrice(price)}</p>
        <button data-id="${id}">Add to cart</button>
      </article>`
    )
    .join("");

  status.textContent = list.length
    ? `${list.length} products found`
    : "No products match your search.";
}

function getFiltered() {
  const term = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) &&
      (cat === "all" || p.category === cat)
  );

  const sort = sortSelect.value;
  if (sort === "asc") return [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "desc") return [...filtered].sort((a, b) => b.price - a.price);
  return filtered;
}

function populateCategories() {
  const cats = [...new Set(products.map((p) => p.category))];
  categorySelect.innerHTML += cats
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");
}

function updateCart() {
  cartCountEl.textContent = cart.length;
  cartTotalEl.textContent = formatPrice(
    cart.reduce((sum, p) => sum + p.price, 0)
  );
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const product = products.find((p) => p.id === Number(btn.dataset.id));
  cart = [...cart, product];
  updateCart();
});

searchInput.addEventListener("input", () => renderProducts(getFiltered()));
categorySelect.addEventListener("change", () => renderProducts(getFiltered()));
sortSelect.addEventListener("change", () => renderProducts(getFiltered()));

populateCategories();
renderProducts(products);
updateCart();