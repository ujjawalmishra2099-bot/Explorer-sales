const products = [
  {
    id: 1,
    name: "3D Printed Mini Statue",
    price: 299,
    image: "https://iili.io/q29yKt1.md.jpg/300x200?text=3D+Statue"
  },
  {
    id: 2,
    name: "3D Printed Keychain",
    price: 99,
    image: "https://iili.io/q2H3CPt.md.jpg/300x200?text=Keychain"
  },
  {
    id: 3,
    name: "3D Printed Mobile Stand",
    price: 199,
    image: "https://iili.io/q2Hfe07.md.jpg/300x200?text=Mobile+Stand"
  },
  {
    id: 4,
    name: "3D Printed Desk Organizer",
    price: 399,
    image: "https://iili.io/q2HCKDG.md.jpg/300x200?text=Desk+Organizer"
  },
  {
    id: 5,
    name: "3D Printed Name Plate",
    price: 349,
    image: "https://iili.io/q2HoJun.md.webp/300x200?text=Name+Plate"
  },
  {
    id: 6,
    name: "3D Printed Pen Holder",
    price: 249,
    image: "https://iili.io/q2HTPLu.jpg/300x200?text=Pen+Holder"
  }
];

function loadProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    grid.appendChild(card);
  });
}

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  let cart = getCart();
  const product = products.find(p => p.id === id);

  if (!product) {
    alert("Product not found!");
    return;
  }

  cart.push(product);
  saveCart(cart);

  alert(product.name + " added to cart!");
  updateCartCount();
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (!cartCount) return;

  cartCount.innerText = getCart().length;
}

function loadCartPage() {
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalSpan = document.getElementById("cartTotal");

  if (!cartItemsDiv || !cartTotalSpan) return;

  const cart = getCart();
  cartItemsDiv.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: ₹${item.price}</p>
      <button class="btn" onclick="removeItem(${index})">Remove</button>
    `;

    cartItemsDiv.appendChild(div);
  });

  cartTotalSpan.innerText = total;
}

function removeItem(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  loadCartPage();
  updateCartCount();
}

function loadCheckoutTotal() {
  const checkoutTotal = document.getElementById("checkoutTotal");
  if (!checkoutTotal) return;

  const cart = getCart();
  let total = cart.reduce((sum, item) => sum + item.price, 0);

  checkoutTotal.innerText = total;
}

function handleOrderForm() {
  const orderForm = document.getElementById("orderForm");
  const successMsg = document.getElementById("successMsg");

  if (!orderForm) return;

  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;

    if (getCart().length === 0) {
      alert("Cart is empty!");
      return;
    }

    successMsg.innerText = `Order Placed Successfully! 🎉 Thank you ${name}. We will contact you on ${mobile}.`;

    localStorage.removeItem("cart");
    orderForm.reset();
    updateCartCount();
  });
}

loadProducts();
updateCartCount();
loadCartPage();
loadCheckoutTotal();
handleOrderForm();