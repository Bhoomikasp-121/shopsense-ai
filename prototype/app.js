let products = [];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const status = document.querySelector("#status");
const retryBtn = document.querySelector("#retry");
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
  categorySelect.innerHTML =
    `<option value="all">All</option>` +
    cats.map((c) => `<option value="${c}">${c}</option>`).join("");
}

function updateCart() {
  cartCountEl.textContent = cart.length;
  cartTotalEl.textContent = formatPrice(
    cart.reduce((sum, p) => sum + p.price, 0)
  );
}

async function loadProducts() {
  retryBtn.hidden = true;
  status.textContent = "Loading products...";
  grid.innerHTML = "";

  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error(`Server returned ${res.status}`);

    const data = await res.json();

    products = data.map(({ id, title, price, category }) => ({
      id,
      name: title,
      price,
      category,
    }));

    populateCategories();
    renderProducts(getFiltered());
  } catch (err) {
    console.error(err);
    status.textContent =
      "Could not load products. Please check your connection and try again.";
    retryBtn.hidden = false;
  }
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
retryBtn.addEventListener("click", loadProducts);

updateCart();
loadProducts();