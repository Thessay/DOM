// /js/script.js

// Helper: convert "100 $" => 100
function getPriceNumber(priceText) {
  return Number(priceText.replace("$", "").trim());
}

function updateTotal() {
  const cards = document.querySelectorAll(".card-body");
  let total = 0;

  cards.forEach((cardBody) => {
    const qtyEl = cardBody.querySelector(".quantity");
    const unitPriceEl = cardBody.querySelector(".unit-price");

    if (!qtyEl || !unitPriceEl) return;

    const qty = Number(qtyEl.textContent.trim());
    const unitPrice = getPriceNumber(unitPriceEl.textContent);

    total += qty * unitPrice;
  });

  document.querySelector(".total").textContent = `${total} $`;
}

// Event delegation: listen once on the parent container
const productsContainer = document.querySelector(".list-products");

productsContainer.addEventListener("click", (e) => {
  const target = e.target;

  // Find the closest product card-body
  const cardBody = target.closest(".card-body");
  if (!cardBody) return;

  const qtyEl = cardBody.querySelector(".quantity");

  // ➕ Increase quantity
  if (target.classList.contains("fa-plus-circle")) {
    let qty = Number(qtyEl.textContent.trim());
    qtyEl.textContent = qty + 1;
    updateTotal();
  }

  // ➖ Decrease quantity (not below 0)
  if (target.classList.contains("fa-minus-circle")) {
    let qty = Number(qtyEl.textContent.trim());
    qtyEl.textContent = Math.max(0, qty - 1);
    updateTotal();
  }

  // 🗑️ Delete item
  if (target.classList.contains("fa-trash-alt")) {
    cardBody.remove();
    updateTotal();
  }

  // ❤️ Like toggle (change color)
  if (target.classList.contains("fa-heart")) {
    // Toggle a "liked" state
    target.classList.toggle("liked");

    // Change color accordingly
    if (target.classList.contains("liked")) {
      target.style.color = "red";
    } else {
      target.style.color = "black";
    }
  }
});

// Initialize total on load (all quantities start at 0 in your HTML)
updateTotal();
