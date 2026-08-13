const products = [
  { id: 1, name: 'Express Delivery', price: 12, desc: 'Fast door-to-door shipping for urgent orders.' },
  { id: 2, name: 'Priority Box', price: 18, desc: 'Secure packaging with premium handling.' },
  { id: 3, name: 'Return Pickup', price: 9, desc: 'Pick up returns without leaving your home.' },
  { id: 4, name: 'Fragile Care', price: 15, desc: 'Special handling for delicate parcels.' }
];

let cartCount = 0;

const productGrid = document.getElementById('productGrid');
const cartCountEl = document.getElementById('cartCount');
const trackingForm = document.getElementById('trackingForm');
const trackingResult = document.getElementById('trackingResult');

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          <p class="price">$${product.price}</p>
          <button class="btn primary" data-id="${product.id}">Add Service</button>
        </article>
      `
    )
    .join('');
}

function updateCart() {
  cartCountEl.textContent = cartCount;
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  cartCount += 1;
  updateCart();
  const name = products.find((p) => p.id === Number(button.dataset.id))?.name;
  alert(`${name} added to your shipment plan`);
});

trackingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const orderId = document.getElementById('orderId').value.trim();

  trackingResult.innerHTML = `
    <h3>Tracking for ${orderId}</h3>
    <p class="muted">Status: In transit and on schedule</p>
    <ul class="status-list">
      <li>Shipment collected</li>
      <li>Label scanned at hub</li>
      <li>Out for delivery</li>
      <li>Delivered to doorstep</li>
    </ul>
  `;
});

renderProducts();
updateCart();
