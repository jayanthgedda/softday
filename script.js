// Product data: [id, name, category, price, label, image URL]
const products = [
  [1, "Lavender Calm Bath Soak", "Bath & body", 349, "BATH TIME", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
  [2, "Cloud Nine Body Butter", "Bath & body", 429, "SOFT SKIN", "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"],
  [3, "Rose Petal Shower Steamer", "Bath & body", 199, "SHOWER RITUAL", "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
  [4, "Silky Shea Hand Cream", "Bath & body", 229, "EVERYDAY PICK", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
  [5, "Daily Dew Hydrating Serum", "Skincare", 599, "GLOW FAVOURITE", "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"],
  [6, "Gentle Cleanse Face Wash", "Skincare", 349, "GENTLE CARE", "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"],
  [7, "Overnight Repair Cream", "Skincare", 549, "NIGHT ROUTINE", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
  [8, "SPF Everyday Face Lotion", "Skincare", 399, "DAYTIME ESSENTIAL", "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85"],
  [9, "Slow Evening Scented Candle", "Relaxation", 399, "BESTSELLER", "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
  [10, "Aroma Roll-On Oil", "Relaxation", 249, "POCKET CALM", "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"],
  [11, "Mini Mindful Moment Diffuser", "Relaxation", 499, "WIND DOWN", "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=85"],
  [12, "Cozy Comfort Eye Pillow", "Relaxation", 299, "SOFT MOMENT", "https://images.unsplash.com/photo-1511295742362-92c96b8f6e5a?auto=format&fit=crop&w=700&q=85"],
  [13, "Cloud Soft Sleep Mask", "Sleep", 249, "SLEEP FAVOURITE", "https://images.unsplash.com/photo-1511295742362-92c96b8f6e5a?auto=format&fit=crop&w=700&q=85"],
  [14, "Pillow Mist — Lavender", "Sleep", 329, "BEDTIME RITUAL", "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"],
  [15, "Rest Easy Herbal Eye Pillow", "Sleep", 279, "REST & RESET", "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
  [16, "Nighttime Wind-Down Kit", "Sleep", 649, "CURATED SET", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
  [17, "Notes to Self Journal", "Mindfulness", 299, "JOURNAL PICK", "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85"],
  [18, "Gratitude Prompt Cards", "Mindfulness", 249, "DAILY PAUSE", "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85"],
  [19, "Five-Minute Reset Journal", "Mindfulness", 349, "MINDFUL MOMENT", "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=700&q=85"],
  [20, "Breathing Exercise Cards", "Mindfulness", 199, "TAKE A BREATH", "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85"],
  [21, "Daily Hydration Bottle", "Wellness", 449, "DAILY HABIT", "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"],
  [22, "Gentle Stretch Band Set", "Wellness", 299, "MOVE A LITTLE", "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85"],
  [23, "Wellness Habit Tracker", "Wellness", 229, "SMALL STEPS", "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85"],
  [24, "Self-Care Sunday Gift Set", "Wellness", 799, "GIFTABLE", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"]
];

let activeCategory = "All";
let selectedInterests = [];
let cart = [];
let yearlyBilling = false;

const productGrid = document.querySelector("#products");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const cartItems = document.querySelector("#cartItems");

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  let visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product[2] === activeCategory;
    const matchesInterests =
      selectedInterests.length === 0 ||
      selectedInterests.includes(product[2]);
    const matchesSearch =
      product[1].toLowerCase().includes(searchTerm) ||
      product[2].toLowerCase().includes(searchTerm);

    return matchesCategory && matchesInterests && matchesSearch;
  });

  if (sortSelect.value === "low") {
    visibleProducts.sort((a, b) => a[3] - b[3]);
  } else if (sortSelect.value === "high") {
    visibleProducts.sort((a, b) => b[3] - a[3]);
  }

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product[5]}" alt="${product[1]}" loading="lazy">
        <span class="tag">${product[4]}</span>
        <button class="add" data-add="${product[0]}" aria-label="Add ${product[1]}">+</button>
      </div>
      <div class="product-info">
        <div class="category">${product[2]}</div>
        <h3>${product[1]}</h3>
        <div class="product-bottom">
          <strong>${formatPrice(product[3])}</strong>
          <span class="stars" aria-label="Decorative rating">★★★★★</span>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelector("#empty").hidden = visibleProducts.length > 0;

  document.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(Number(button.dataset.add));
    });
  });
}

function addToCart(productId) {
  const product = products.find((item) => item[0] === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item[0] === productId);
  if (existingItem) {
    existingItem[6] += 1;
  } else {
    cart.push([...product, 1]);
  }

  renderCart();
  showToast(product[1] + " added to your bag");
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item[6], 0);
  const subtotal = cart.reduce(
    (total, item) => total + item[3] * item[6],
    0
  );

  document.querySelector("#bagCount").textContent = itemCount;
  document.querySelector("#countText").textContent = `(${itemCount})`;
  document.querySelector("#total").textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">Your bag is empty. Add a little care.</p>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-row">
      <img src="${item[5]}" alt="${item[1]}">
      <div>
        <h4>${item[1]}</h4>
        <small>${formatPrice(item[3])} × ${item[6]}</small>
      </div>
      <button data-remove="${item[0]}">Remove</button>
    </div>
  `).join("");

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.remove));
    });
  });
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item[0] !== productId);
  renderCart();
}

function openOverlay(overlayId) {
  document.querySelectorAll(".overlay").forEach((overlay) => {
    overlay.classList.remove("show");
  });
  document.getElementById(overlayId).classList.add("show");
}

function closeOverlay(overlay) {
  overlay.classList.remove("show");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function updateBillingPrices() {
  [1, 2, 3].forEach((planNumber) => {
    const priceElement = document.querySelector(`#p${planNumber}`);
    const periodElement = document.querySelector(`#t${planNumber}`);
    const priceType = yearlyBilling ? "year" : "month";

    priceElement.textContent = "₹" + priceElement.dataset[priceType];
    periodElement.textContent = yearlyBilling ? "/ year" : "/ month";
  });

  document.querySelector("#billing").classList.toggle("yearly", yearlyBilling);
}

// Choosing a category clears a previous ritual selection.
document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    selectedInterests = [];

    document.querySelectorAll("[data-filter]").forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#bagOpen").addEventListener("click", () => {
  openOverlay("cartOverlay");
});
document.querySelector("#buildOpen").addEventListener("click", () => {
  openOverlay("buildModal");
});
document.querySelector("#signIn").addEventListener("click", () => {
  openOverlay("loginModal");
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    closeOverlay(button.closest(".overlay"));
  });
});

document.querySelectorAll(".overlay").forEach((overlay) => {
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeOverlay(overlay);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".overlay").forEach(closeOverlay);
  }
});

document.querySelector("#apply").addEventListener("click", () => {
  selectedInterests = [...document.querySelectorAll(".interest input:checked")]
    .map((checkbox) => checkbox.value);

  if (selectedInterests.length === 0) {
    showToast("Choose at least one ritual to continue.");
    return;
  }

  activeCategory = "All";
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === "All");
  });

  renderProducts();
  closeOverlay(document.querySelector("#buildModal"));
  showToast("Showing products for your selected interests");
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#billing").addEventListener("click", () => {
  yearlyBilling = !yearlyBilling;
  updateBillingPrices();
});

document.querySelectorAll(".choose").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.dataset.plan + " selected — demo subscription only.");
  });
});

document.querySelector("#checkout").addEventListener("click", () => {
  const message = cart.length
    ? "Demo checkout — connect a payment provider to accept orders."
    : "Your bag is empty.";
  showToast(message);
});

document.querySelector("#newsletter").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsMsg").textContent = "You're on the list (demo)!";
  event.target.reset();
});

document.querySelector("#login").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Demo sign-in is not connected to accounts.");
  event.target.reset();
});

document.querySelector("#menu").addEventListener("click", () => {
  document.querySelector("#nav").classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#nav").classList.remove("open");
  });
});

document.querySelector("#searchJump").addEventListener("click", () => {
  searchInput.focus();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Set up the product list and shopping bag on first page load.
renderProducts();
renderCart();
