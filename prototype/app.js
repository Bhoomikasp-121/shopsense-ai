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
const status = document.querySelector("#status");
const cartCountEl = document.querySelector("#cart-count");

let cart = [];

const formatPrice = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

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
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) &&
      (cat === "all" || p.category === cat)
  );
}

function populateCategories() {
  const cats = [...new Set(products.map((p) => p.category))];
  categorySelect.innerHTML += cats
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const product = products.find((p) => p.id === Number(btn.dataset.id));
  cart = [...cart, product];
  cartCountEl.textContent = cart.length;
});

searchInput.addEventListener("input", () => renderProducts(getFiltered()));
categorySelect.addEventListener("change", () => renderProducts(getFiltered()));

populateCategories();
renderProducts(products);
