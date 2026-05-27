const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const accordionItems = document.querySelectorAll(".accordion-item");
const revealElements = document.querySelectorAll(".reveal");
const carousel = document.getElementById("productCarousel");
const prevButton = document.getElementById("carouselPrev");
const nextButton = document.getElementById("carouselNext");
const particlesCanvas = document.getElementById("particlesCanvas");
const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const cartClose = document.getElementById("cartClose");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCart");
const whatsappCheckoutButton = document.getElementById("whatsappCheckout");
const addToCartButtons = document.querySelectorAll("[data-add-to-cart]");

navToggle?.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";
navMenu?.querySelectorAll("a").forEach((link) => {
  const target = link.getAttribute("href");
  if (target === currentPage) {
    link.classList.add("active");
  }
});

const applyTheme = (theme) => {
  document.body.classList.toggle("dark-mode", theme === "dark");
  localStorage.setItem("uat-theme", theme);
};

const savedTheme = localStorage.getItem("uat-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  applyTheme(nextTheme);
});

accordionItems.forEach((item, index) => {
  const trigger = item.querySelector(".accordion-trigger");
  const content = item.querySelector(".accordion-content");

  const setState = (active) => {
    item.classList.toggle("active", active);
    trigger.setAttribute("aria-expanded", String(active));
    content.style.maxHeight = active ? `${content.scrollHeight}px` : "0px";
  };

  if (index === 0) {
    setState(true);
  }

  trigger.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    accordionItems.forEach((other) => {
      const otherTrigger = other.querySelector(".accordion-trigger");
      const otherContent = other.querySelector(".accordion-content");
      other.classList.remove("active");
      otherTrigger.setAttribute("aria-expanded", "false");
      otherContent.style.maxHeight = "0px";
    });

    if (!isActive) {
      setState(true);
    }
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach((element) => revealObserver.observe(element));

const updateScrollUi = () => {
  backToTop.classList.toggle("visible", window.scrollY > 420);
};

window.addEventListener("scroll", updateScrollUi);
window.addEventListener("resize", () => {
  document.querySelectorAll(".accordion-item.active .accordion-content").forEach((content) => {
    content.style.maxHeight = `${content.scrollHeight}px`;
  });
  resizeParticles();
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const scrollCarousel = (direction) => {
  if (!carousel) return;
  const firstCard = carousel.querySelector(".product-card");
  if (!firstCard) return;
  const gap = 20;
  const amount = firstCard.getBoundingClientRect().width + gap;
  carousel.scrollBy({ left: direction * amount, behavior: "smooth" });
};

prevButton?.addEventListener("click", () => scrollCarousel(-1));
nextButton?.addEventListener("click", () => scrollCarousel(1));

let autoCarousel;
const startCarousel = () => {
  if (!carousel || window.innerWidth <= 860) return;
  stopCarousel();
  autoCarousel = window.setInterval(() => {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const nearEnd = carousel.scrollLeft >= maxScroll - 10;
    if (nearEnd) {
      carousel.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    scrollCarousel(1);
  }, 3200);
};

const stopCarousel = () => {
  if (autoCarousel) {
    window.clearInterval(autoCarousel);
  }
};

carousel?.addEventListener("mouseenter", stopCarousel);
carousel?.addEventListener("mouseleave", startCarousel);
window.addEventListener("resize", startCarousel);
startCarousel();

const particleState = {
  ctx: null,
  particles: [],
  width: 0,
  height: 0,
  rafId: 0
};

const createParticles = () => {
  const total = Math.min(46, Math.floor(window.innerWidth / 28));
  particleState.particles = Array.from({ length: total }, () => ({
    x: Math.random() * particleState.width,
    y: Math.random() * particleState.height,
    size: Math.random() * 2.2 + 0.6,
    speedX: (Math.random() - 0.5) * 0.22,
    speedY: Math.random() * 0.4 + 0.12,
    alpha: Math.random() * 0.5 + 0.18
  }));
};

function resizeParticles() {
  if (!particlesCanvas) return;
  particleState.width = window.innerWidth;
  particleState.height = window.innerHeight;
  particlesCanvas.width = particleState.width;
  particlesCanvas.height = particleState.height;
  createParticles();
}

const drawParticles = () => {
  if (!particleState.ctx) return;
  particleState.ctx.clearRect(0, 0, particleState.width, particleState.height);

  particleState.particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.y > particleState.height + 10) {
      particle.y = -10;
      particle.x = Math.random() * particleState.width;
    }

    if (particle.x > particleState.width + 10) particle.x = -10;
    if (particle.x < -10) particle.x = particleState.width + 10;

    particleState.ctx.beginPath();
    particleState.ctx.fillStyle = `rgba(255, 214, 77, ${particle.alpha})`;
    particleState.ctx.shadowColor = "rgba(255, 214, 77, 0.35)";
    particleState.ctx.shadowBlur = 12;
    particleState.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    particleState.ctx.fill();
  });

  particleState.rafId = window.requestAnimationFrame(drawParticles);
};

if (particlesCanvas) {
  particleState.ctx = particlesCanvas.getContext("2d");
  resizeParticles();
  drawParticles();
}

updateScrollUi();

const CART_KEY = "bumbletech-cart";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));
const formatPrice = (value) => `$${Number(value || 0).toLocaleString("es-MX")}`;

const updateCartBadges = (items) => {
  document.querySelectorAll("[data-cart-count]").forEach((badge) => {
    badge.textContent = String(items.reduce((sum, item) => sum + item.quantity, 0));
  });
};

const renderCart = () => {
  if (!cartItemsContainer || !cartTotal) return;

  const items = getCart();

  updateCartBadges(items);

  if (!items.length) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        Tu carrito está vacío. Agrega un producto para preparar el pedido por WhatsApp.
      </div>
    `;

    cartTotal.textContent = "$0";
    return;
  }

  let total = 0;

  cartItemsContainer.innerHTML = items.map((item, index) => {

    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;

    const subtotal = price * quantity;

    total += subtotal;

    return `
      <article class="cart-item">
        <div class="cart-item-top">
          <div>
            <h4>${item.name}</h4>

            <p>
              ${formatPrice(price)} x ${quantity}
            </p>

            <strong>
              Subtotal: ${formatPrice(subtotal)}
            </strong>
          </div>

          <button 
            class="cart-remove" 
            data-remove-index="${index}">
            Quitar
          </button>
        </div>
      </article>
    `;
  }).join("");

  cartTotal.textContent = formatPrice(total);

  cartItemsContainer.querySelectorAll("[data-remove-index]").forEach((button) => {

    button.addEventListener("click", () => {

      const next = getCart();

      next.splice(Number(button.dataset.removeIndex), 1);

      saveCart(next);

      renderCart();
    });

  });

};

const openCart = () => {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("visible");
  cartDrawer.setAttribute("aria-hidden", "false");
};

const closeCart = () => {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("visible");
  cartDrawer.setAttribute("aria-hidden", "true");
};

cartToggle?.addEventListener("click", openCart);
cartClose?.addEventListener("click", closeCart);
cartOverlay?.addEventListener("click", closeCart);

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.product || "Producto BumbleTech";
    const price = Number(button.dataset.price || 0);
    const cart = getCart();
    const existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    saveCart(cart);
    renderCart();
    openCart();
  });
});

clearCartButton?.addEventListener("click", () => {
  saveCart([]);
  renderCart();
});

whatsappCheckoutButton?.addEventListener("click", () => {
  const items = getCart();
  if (!items.length) {
    openCart();
    return;
  }

  const number = document.body.dataset.whatsapp || "";
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const lines = [
    "Hola BumbleTech, quiero pedir estos productos:",
    ...items.map((item) => `- ${item.name} x${item.quantity} (${formatPrice(item.price)})`),
    `Total estimado: ${formatPrice(total)}`
  ];
  const message = encodeURIComponent(lines.join("\n"));
  const url = `https://wa.me/${8299679292}?text=${message}`;
  window.open(url, "_blank");
});

renderCart();
