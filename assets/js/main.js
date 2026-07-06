/* =========================================================
   Eddha Chikankari — render catalogue + category filter
   Reads PRODUCTS from products.js
   ========================================================= */

// Soft pastel tints used for auto-generated placeholder tiles.
// Keys must match the `color` values used in products.js.
const COLOR_SWATCHES = {
  "Ivory":       "#F3ECDD",
  "White":       "#F6F3EC",
  "Blush Pink":  "#EBD7D2",
  "Powder Blue": "#D9E3E6",
  "Sage Green":  "#DDE3CE",
  "Lemon":       "#EFE7C8"
};
const DEFAULT_TINT = "#EFE7DA";

/* Build an inline SVG "tile" so the grid looks intentional before
   real photos are added. White chikan-style floral buti on a pastel field. */
function placeholderTile(product) {
  const tint = COLOR_SWATCHES[product.color] || DEFAULT_TINT;
  const label = product.color;
  return `
  <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img"
       aria-label="${escapeAttr(product.name)} — sample image">
    <rect width="300" height="400" fill="${tint}"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.9"
       transform="translate(150 178)">
      <!-- central flower (phanda / murri motif) -->
      <circle r="10" fill="#FFFFFF" stroke="none" opacity="0.95"/>
      <g stroke-linecap="round">
        <ellipse cx="0" cy="-34" rx="12" ry="24"/>
        <ellipse cx="0" cy="34"  rx="12" ry="24"/>
        <ellipse cx="-34" cy="0" rx="24" ry="12"/>
        <ellipse cx="34"  cy="0" rx="24" ry="12"/>
        <ellipse cx="-24" cy="-24" rx="10" ry="20" transform="rotate(45 -24 -24)"/>
        <ellipse cx="24"  cy="-24" rx="10" ry="20" transform="rotate(-45 24 -24)"/>
        <ellipse cx="-24" cy="24"  rx="10" ry="20" transform="rotate(-45 -24 24)"/>
        <ellipse cx="24"  cy="24"  rx="10" ry="20" transform="rotate(45 24 24)"/>
      </g>
      <!-- trailing vine (bel) -->
      <path d="M0 58 q 22 30 0 70 q -22 40 0 78" opacity="0.7"/>
      <circle cx="14" cy="96"  r="4" fill="#FFFFFF" stroke="none" opacity="0.8"/>
      <circle cx="-14" cy="140" r="4" fill="#FFFFFF" stroke="none" opacity="0.8"/>
      <path d="M0 -58 q 22 -30 0 -70" opacity="0.7"/>
    </g>
    <text x="150" y="372" text-anchor="middle"
          font-family="Cormorant Garamond, Georgia, serif" font-style="italic"
          font-size="16" fill="#8A7B63" opacity="0.85">${escapeAttr(label)}</text>
  </svg>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}
function escapeAttr(s) { return escapeHtml(s); }

function categoryLabel(cat) {
  return cat === "saree" ? "Saree" : "Suit";
}

function cardMarkup(product) {
  const media = product.image
    ? `<img src="${escapeAttr(product.image)}" alt="${escapeAttr(product.name)}" loading="lazy" />`
    : placeholderTile(product);

  const badge = (product.tags && product.tags.includes("new"))
    ? `<span class="card__badge">New</span>`
    : "";

  return `
    <article class="card" data-category="${escapeAttr(product.category)}">
      <div class="card__media">
        ${badge}
        ${media}
      </div>
      <div class="card__body">
        <span class="card__cat">${categoryLabel(product.category)}</span>
        <h3 class="card__name">${escapeHtml(product.name)}</h3>
        <p class="card__desc">${escapeHtml(product.description)}</p>
        <p class="card__meta">${escapeHtml(product.fabric)} &middot; ${escapeHtml(product.color)}</p>
        <p class="card__price">${escapeHtml(product.price)}</p>
      </div>
    </article>`;
}

function render(filter) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const items = (filter && filter !== "all")
    ? PRODUCTS.filter(p => p.category === filter)
    : PRODUCTS;
  grid.innerHTML = items.map(cardMarkup).join("");
}

function initFilters() {
  const chips = document.querySelectorAll("#filters .chip");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => {
        c.classList.remove("is-active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      render(chip.dataset.filter);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  render("all");
  initFilters();
});
