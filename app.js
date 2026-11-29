/* =====================================================================
   Power Studio — Freelancer storefront
   ---------------------------------------------------------------------
   Everything sellable is data-driven below. To ADD A NEW FRAMEWORK demo,
   add one entry to PORTFOLIO. To change pricing, edit PACKAGES / CARE /
   ADDONS. Payments use Stripe Payment Links: the deposit link is in
   CONFIG, and each care plan can have its own stripeLink.
   ===================================================================== */

const CONFIG = {
  web3formsKey: "118e9a29-bf8e-4f4b-b262-09ea5a1de6af",
  deposit: 99,
  // Stripe Payment Link for the $99 website deposit
  stripeDepositLink: "https://buy.stripe.com/7sYdRbdxt2wt5nSa5H9oc0k",
};

/* ---------- Framework demos ---------- */
const PORTFOLIO = [
  { id: "fitness", name: "Fitness Studio", tagline: "3D build", url: "https://joshpower32.github.io/Fitness-Studio-Framework/",
    desc: "3D animated hero, scroll effects, live class schedule, and membership tiers — for gyms, HIIT boxes, yoga studios, and trainers.",
    tags: ["3D", "Schedule", "Memberships"], image: "assets/previews/fitness.jpg" },
  { id: "tattoo", name: "Tattoo Studio", tagline: "3D build", url: "https://joshpower32.github.io/Tattoo-Studio-Framework/",
    desc: "Ink-dark 3D hero, a portfolio that filters by style, artist profiles, session rates, and a consult form that books work — for tattoo and piercing studios.",
    tags: ["3D", "Portfolio", "Consults"], image: "assets/previews/tattoo.jpg" },
  { id: "medspa", name: "Medspa & Skin Clinic", tagline: "3D build", url: "https://joshpower32.github.io/Med-Spa-Framework/",
    desc: "Silk-smooth 3D hero, a treatment finder that turns browsers into consult bookings, honest pricing, and memberships — for medspas, laser clinics, and injectors.",
    tags: ["3D", "Treatment finder", "Memberships"], image: "assets/previews/medspa.jpg" },
  { id: "church", name: "Church & Community", tagline: "3D build", url: "https://joshpower32.github.io/Church-Framework/",
    desc: "Candlelit 3D hero, a ministry finder that helps visitors find their place, plan-a-visit form, and giving — for churches, charities, and community organizations.",
    tags: ["3D", "Ministry finder", "Plan a visit"], image: "assets/previews/church.jpg" },
  { id: "realestate", name: "Real Estate Agent", tagline: "Agent site", url: "https://joshpower32.github.io/Real-Estate-Framework/",
    desc: "For real estate agents, salespeople, and interior decorators — property listings, mortgage calculator, and lead-capture forms that bring you buyer and seller leads.",
    tags: ["Listings", "Lead capture"], image: "assets/previews/realestate.jpg" },
  { id: "flower", name: "Flower Shop", tagline: "Online store", url: "https://joshpower32.github.io/Flower-Shop-Framework/",
    desc: "A full e-commerce store with cart, checkout, and stock — for florists, bakeries, and any small shop selling online.",
    tags: ["E-commerce", "Cart & checkout"], image: "assets/previews/flower.jpg" },
  { id: "restaurant", name: "Restaurant / Café", tagline: "Menu & reservations", url: "https://joshpower32.github.io/Restaurant-Framework/",
    desc: "Filterable menu with dietary tags, image gallery, guest reviews, and online reservations — for restaurants, cafés, bistros, pizzerias, and food trucks.",
    tags: ["Menu", "Reservations"], image: "assets/previews/restaurant.jpg" },
  { id: "creator", name: "Creator Portfolio", tagline: "Models & influencers", url: "https://joshpower32.github.io/Creator-Portfolio-Framework/",
    desc: "Image & video gallery, social media links, product shop, and exclusive membership tiers — for models, creators, and influencers.",
    tags: ["Gallery", "Video", "Shop", "Socials"], image: "assets/previews/creator.jpg" },
  { id: "barbershop", name: "Barbershop", tagline: "Booking & services", url: "https://joshpower32.github.io/Barbershop-Framework/",
    desc: "Gallery, barber profiles, online booking, and services — for barbershops, salons, and grooming professionals.",
    tags: ["Booking", "Services"], image: "assets/previews/barbershop.jpg" },
  { id: "contractor", name: "Contractor / Trades", tagline: "Service business", url: "https://joshpower32.github.io/Contractor-Framework/",
    desc: "Project gallery, services, reviews, and a quote-request form — built for renovators, trades, and home services.",
    tags: ["Lead form", "Gallery"], image: "assets/previews/contractor.jpg" },
  { id: "portfolio", name: "Portfolio & Resume", tagline: "Personal brand", url: "https://joshpower32.github.io/Portfolio-Resume-Framework/",
    desc: "A clean personal site with work gallery and résumé — for freelancers, creatives, and job seekers. 10 styles to choose from.",
    tags: ["Personal", "Multi-style"], image: "assets/previews/portfolio.jpg" },
  { id: "car", name: "Car Dealership", tagline: "Inventory site", url: "https://joshpower32.github.io/Car-Dealership-Framework/",
    desc: "Searchable vehicle inventory, detail pages, and a live finance calculator — for dealers and private sellers.",
    tags: ["Inventory", "Calculator"], image: "assets/previews/car.jpg" },
];

/* ---------- Website package (one price for any demo) ---------- */
const PACKAGES = [
  { id: "website", name: "Custom Website", price: 699, featured: true, for: "Any demo on this page, or your own idea — same price for every business.",
    features: ["Built from any demo, including the 3D ones", "Up to 5 pages / sections", "Your branding, content, and colours", "Mobile-friendly and fast", "Contact / booking request form", "Basic SEO setup", "Free hosting setup", "2 rounds of revisions", "Live in about 2 weeks"] },
];

/* ---------- Add-ons ---------- */
const ADDONS = [
  { id: "addon-page",   name: "Extra page / section", price: 99 },
  { id: "addon-copy",   name: "Copywriting (1 page)", price: 69 },
  { id: "addon-domain", name: "Domain registration & setup help", price: 39 },
  { id: "addon-stripe", name: "Stripe payment links setup (up to 5)", price: 79 },
  { id: "addon-rush",   name: "Rush delivery",        price: 150 },
];

/* ---------- Care plans ---------- */
const CARE = [
  { id: "basic", name: "Care Basic", price: 29, stripeLink: "",
    features: ["Hosting & domain management", "Security & software updates", "Up to 30 min of edits / month", "Email support"] },
  { id: "plus", name: "Care Plus", price: 59, featured: true, stripeLink: "",
    features: ["Everything in Basic", "1 hour of content updates / month", "Monthly analytics snapshot", "Priority support"] },
  { id: "pro", name: "Care Pro", price: 99, stripeLink: "",
    features: ["Everything in Plus", "Store / listing management", "Quarterly content refresh", "Ongoing SEO & speed tuning"] },
];

/* =====================================================================
   Utilities
   ===================================================================== */
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + Math.round(n).toLocaleString("en-CA");

/* ---------- SVG fallback ---------- */
function gradientSVG(seed = 0) {
  const h = (seed * 47 + 36) % 360;
  return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preview placeholder">
    <defs><linearGradient id="sg${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},30%,28%)"/><stop offset="1" stop-color="hsl(${h},24%,16%)"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#sg${seed})"/>
    <circle cx="250" cy="56" r="30" fill="hsl(42,60%,55%)" opacity=".5"/></svg>`;
}

/* =====================================================================
   Cart
   ===================================================================== */
// Keep only saved items that are still sold at the same price
const CURRENT = new Map([
  ...PACKAGES.map((p) => ["pkg-" + p.id, p.price]),
  ...ADDONS.map((a) => [a.id, a.price]),
  ...CARE.map((c) => ["care-" + c.id, c.price]),
]);
let cart = JSON.parse(localStorage.getItem("ps_cart") || "[]")
  .filter((i) => CURRENT.get(i.id) === i.price);

/* Single source of truth for cart math — used by the drawer totals, the
   checkout button, and the deposit modal so the numbers never disagree. */
function cartPricing() {
  const careItem = cart.find((i) => i.type === "care");
  const nonCare = cart.filter((i) => i.type !== "care");
  const projectTotal = nonCare.reduce((s, i) => s + (i.price || 0), 0);
  return { careItem, nonCare, projectTotal };
}

function saveCart() {
  localStorage.setItem("ps_cart", JSON.stringify(cart));
}

function addToCart(item) {
  if (item.type === "package") {
    const idx = cart.findIndex((i) => i.type === "package");
    if (idx !== -1) {
      const old = cart.splice(idx, 1)[0];
      if (old.id === item.id) { toast(`${item.name} is already in your cart`); openCartDrawer(); return; }
    }
    cart.unshift(item);
  } else if (item.type === "care") {
    const idx = cart.findIndex((i) => i.type === "care");
    if (idx !== -1) {
      const old = cart.splice(idx, 1)[0];
      if (old.id === item.id) { toast(`${item.name} is already in your cart`); openCartDrawer(); return; }
    }
    cart.push(item);
  } else {
    if (cart.some((i) => i.id === item.id)) { toast(`${item.name} is already in your cart`); openCartDrawer(); return; }
    cart.push(item);
  }
  saveCart();
  updateCartCount();
  renderCartItems();
  openCartDrawer();
  toast(`${item.name} added to cart`);
  pulseCartBtn();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  updateCartCount();
  renderCartItems();
}

function updateCartCount() {
  const badge = $("cartBadge");
  if (!badge) return;
  const n = cart.length;
  const unpaid = n === 0 && getPending();
  badge.textContent = unpaid ? "!" : n;
  badge.hidden = n === 0 && !unpaid;
  const btn = $("cartBtn");
  if (btn) btn.setAttribute("aria-label", `View cart (${n} item${n !== 1 ? "s" : ""})`);
}

function pulseCartBtn() {
  const btn = $("cartBtn");
  if (!btn) return;
  btn.classList.remove("pulse");
  requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add("pulse")));
  setTimeout(() => btn.classList.remove("pulse"), 400);
}

function openCartDrawer() {
  $("cartDrawer").classList.add("open");
  $("cartDrawer").setAttribute("aria-hidden", "false");
  $("cartOverlay").classList.add("open");
  $("cartOverlay").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCartDrawer() {
  $("cartDrawer").classList.remove("open");
  $("cartDrawer").setAttribute("aria-hidden", "true");
  $("cartOverlay").classList.remove("open");
  $("cartOverlay").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderCartItems() {
  const list = $("cartItemList");
  const footer = $("cartFooter");
  const empty = $("cartEmpty");
  if (!list) return;
  renderPending();

  if (cart.length === 0) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    if (footer) footer.hidden = true;
    return;
  }
  if (empty) empty.hidden = true;
  if (footer) footer.hidden = false;

  list.innerHTML = cart.map((item) => `
    <li class="cart-item">
      <div class="cart-item-info">
        <span class="cart-item-label">${esc(item.typeLabel)}</span>
        <strong class="cart-item-name">${esc(item.name)}</strong>
        <span class="cart-item-price">${esc(item.priceDisplay)}${item.priceSuffix ? ` <small>${esc(item.priceSuffix)}</small>` : ""}</span>
      </div>
      <button class="cart-remove" data-remove="${esc(item.id)}" aria-label="Remove ${esc(item.name)}">&times;</button>
    </li>`).join("");

  list.querySelectorAll("[data-remove]").forEach((btn) =>
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove)));

  const { nonCare, careItem, projectTotal } = cartPricing();

  const totalsEl = $("cartTotals");
  if (totalsEl) {
    let html = "";
    if (careItem) {
      html += `<div class="cart-total-row cart-care-row"><span>${esc(careItem.name)} <em style="font-size:.76rem;color:var(--muted);font-style:normal">(monthly)</em></span><span>${money(careItem.price)}<small style="font-size:.72rem;color:var(--muted)">/mo</small></span></div>`;
    }
    if (nonCare.length > 0) {
      html += `<div class="cart-grand-total"><span>Total</span><span>${money(projectTotal)}</span></div>`;
    }
    totalsEl.innerHTML = html;
  }

  updateCheckoutButton();
}

/* The monthly link for a care plan in the cart ("" until one is added in CARE) */
const careLink = (item) => CARE.find((c) => "care-" + c.id === item?.id)?.stripeLink || "";

function updateCheckoutButton() {
  const btn = $("cartCheckoutBtn");
  const note = $("cartCheckoutNote");
  if (!btn) return;

  if (cart.some((i) => i.type === "package")) {
    const { projectTotal } = cartPricing();
    btn.textContent = `Checkout — ${money(CONFIG.deposit)} deposit`;
    btn.dataset.mode = "order";
    if (note) note.textContent = `${money(CONFIG.deposit)} deposit applied to your ${money(projectTotal)} total`;
  } else if (cart.length === 1 && careLink(cart[0])) {
    btn.textContent = `Checkout — ${money(cart[0].price)} / month`;
    btn.dataset.mode = "order";
    if (note) note.textContent = "Billed monthly through Stripe · cancel anytime";
  } else {
    btn.textContent = "Send an enquiry";
    btn.dataset.mode = "enquiry";
    if (note) note.textContent = cart.some((i) => i.type === "addon")
      ? "Add the website package to order add-ons online"
      : "Email me to set up your care plan";
  }
}

function handleCartCheckout() {
  closeCartDrawer();
  if ($("cartCheckoutBtn")?.dataset.mode === "order") openOrderModal();
  else $("contact").scrollIntoView({ behavior: "smooth" });
}

/* =====================================================================
   Checkout: send the order to me, then pay through Stripe
   ===================================================================== */
function newOrderNumber() {
  const d = new Date();
  const date = [d.getFullYear() % 100, d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => chars[n % chars.length]).join("");
  return `PS-${date}-${rand}`;
}

/* Emails the order details to me. Returns true once Web3Forms accepts them. */
async function sendOrder({ orderNumber, name, email }, summary) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    const fd = new FormData();
    fd.append("access_key", CONFIG.web3formsKey);
    fd.append("subject", `NEW ORDER ${orderNumber} — ${name} (check Stripe for payment)`);
    fd.append("from_name", "Power Studio Storefront");
    fd.append("name", name);
    fd.append("email", email);
    fd.append("message", summary);
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: fd, signal: ctrl.signal });
    return (await res.json()).success === true;
  } catch (_) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function openOrderModal() {
  const { careItem, nonCare, projectTotal } = cartPricing();
  const isProject = nonCare.length > 0;
  const dueNow = isProject ? CONFIG.deposit : careItem.price;
  const payLink = isProject ? CONFIG.stripeDepositLink : careLink(careItem);
  const orderNumber = newOrderNumber();

  const itemRows = cart.map((i) => `
    <div class="co-line${i.type === "care" ? " co-care-line" : ""}">
      <span>${esc(i.name)}</span>
      <span>${esc(i.priceDisplay)}${i.priceSuffix ? ` <small>${esc(i.priceSuffix)}</small>` : ""}</span>
    </div>`).join("");

  $("checkoutBody").innerHTML = `
    <div class="co-head">
      <h3>Place your order</h3>
      <p class="muted">Review your order. You'll pay securely through Stripe on the next step.</p>
    </div>
    <form id="coForm">
      <div class="co-contact-row">
        <div class="field"><label>Your name<input id="coName" required maxlength="60" placeholder="Jane Smith" autocomplete="name"></label></div>
        <div class="field"><label>Your email<input id="coEmail" type="email" required maxlength="120" placeholder="jane@example.com" autocomplete="email"></label></div>
      </div>
      <div class="co-sum">
        ${itemRows}
        ${isProject ? `<div class="co-line co-total"><span>Project total</span><b>${money(projectTotal)}</b></div>` : ""}
        <div class="co-line co-total"><span>Due now</span><b class="co-deposit-b">${money(dueNow)}</b></div>
      </div>
      ${isProject ? `<label class="co-agree"><input type="checkbox" id="coAgree" required>
        <span>I understand the ${money(CONFIG.deposit)} deposit is non-refundable and agree to the deposit and refund policy below.</span></label>
      <details class="co-terms"><summary>Read the deposit and refund policy</summary>${document.querySelector("#policies .policy-card p").innerHTML}</details>` : ""}
      <div class="co-pay"><button class="btn btn-primary btn-block" id="coPayBtn" type="submit">Continue to payment →</button></div>
    </form>
    <p class="co-note" id="coNote" role="status">No HST.${isProject ? "" : ` <a href="#policies" class="coPolicies">Refund policy</a>.`}</p>`;

  $("coForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("coName").value.trim();
    const email = $("coEmail").value.trim();
    if (!name) { $("coName").focus(); toast("Please enter your name."); return; }
    if (isProject && !$("coAgree").checked) { $("coAgree").focus(); toast("Please accept the deposit policy."); return; }

    const btn = $("coPayBtn");
    btn.disabled = true;
    btn.textContent = "Sending your order…";

    const lines = cart.map((i) => `  • ${i.name} — ${i.priceDisplay}${i.priceSuffix ? " " + i.priceSuffix : ""}`).join("\n");
    const summary = `Order ${orderNumber}\nCustomer: ${name}\nEmail: ${email}\n\n${lines}\n\n` +
      (isProject ? `Project total: ${money(projectTotal)}\n` : "") +
      `Due now through Stripe: ${money(dueNow)} (not yet verified)` +
      (isProject ? `\nCustomer accepted the non-refundable deposit policy on ${new Date().toLocaleString("en-CA")}` : "");

    if (!(await sendOrder({ orderNumber, name, email }, summary))) {
      btn.disabled = false;
      btn.textContent = "Try again →";
      $("coNote").textContent = "Your order didn't go through. Please try again or email josh@powerstudiostorefront.com.";
      return;
    }
    savePending({ orderNumber, email, dueNow, isProject, careId: careItem?.id, saved: Date.now() });
    cart = []; saveCart(); updateCartCount(); renderCartItems();
    showPaymentStep({ orderNumber, email, dueNow, isProject, payLink });
  });

  $("checkoutBody").querySelector(".coPolicies")?.addEventListener("click", closeCheckout);
  openModal();
}

function showPaymentStep({ orderNumber, email, dueNow, isProject, payLink }) {
  // The order number and email travel with the link so payments are easy to match
  const url = `${payLink}?client_reference_id=${encodeURIComponent(orderNumber)}&prefilled_email=${encodeURIComponent(email)}`;

  $("checkoutBody").innerHTML = `
    <div class="co-head">
      <p class="pay-eyebrow">Order ${esc(orderNumber)}</p>
      <h3>Complete your ${isProject ? "deposit" : "subscription"}</h3>
      <p class="muted">Your order details have been received. Complete your payment to ${isProject ? "reserve your project" : "start your care plan"}.</p>
    </div>
    <div class="pay-card">
      <div class="pay-amount"><span>Amount due${isProject ? "" : " monthly"}</span><b>${money(dueNow)} <small>CAD</small></b></div>
    </div>
    <a class="btn btn-primary btn-block" href="${esc(url)}" target="_blank" rel="noopener">Pay securely with Stripe →</a>
    <p class="co-note">Payment opens on Stripe in a new tab. Your card details are never entered on this site.</p>
    <p class="co-note">Questions before paying? Email <a href="mailto:josh@powerstudiostorefront.com?subject=Order%20${esc(orderNumber)}">josh@powerstudiostorefront.com</a>. See the <a href="#policies" class="coPolicies">refund policy</a>.</p>`;

  $("checkoutBody").querySelector(".coPolicies").addEventListener("click", closeCheckout);
}

/* ---------- Unpaid order: keeps the payment button available after closing ---------- */
const PENDING_KEY = "ps_pending";
const PENDING_DAYS = 7;

function getPending() {
  try {
    const p = JSON.parse(localStorage.getItem(PENDING_KEY));
    if (!p || Date.now() - p.saved > PENDING_DAYS * 864e5) return null;
    const payLink = p.isProject ? CONFIG.stripeDepositLink : careLink({ id: p.careId });
    return payLink ? { ...p, payLink } : null;
  } catch (_) {
    return null;
  }
}

function savePending(order) {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(order)); } catch (_) {}
}

function renderPending() {
  $("cartPending")?.remove();
  const p = getPending();
  if (!p) return;
  const box = document.createElement("div");
  box.id = "cartPending";
  box.className = "cart-pending";
  box.innerHTML = `
    <p>Order <b>${esc(p.orderNumber)}</b> was sent. If you haven't paid yet, you can finish here.</p>
    <button type="button" class="btn btn-primary btn-block" data-resume>Finish payment</button>
    <button type="button" class="btn btn-ghost btn-sm btn-block" data-dismiss>Already paid or cancelled? Dismiss</button>`;
  $("cartEmpty").before(box);
  box.querySelector("[data-resume]").addEventListener("click", () => {
    closeCartDrawer();
    showPaymentStep(p);
    openModal();
  });
  box.querySelector("[data-dismiss]").addEventListener("click", () => {
    try { localStorage.removeItem(PENDING_KEY); } catch (_) {}
    updateCartCount();
    renderCartItems();
  });
}

/* =====================================================================
   Render: work demos
   ===================================================================== */
function renderWork() {
  $("workGrid").innerHTML = PORTFOLIO.map((p, i) => {
    const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const thumb = p.image
      ? `<img src="${esc(p.image)}" alt="Preview of the ${esc(p.name)} demo site" width="640" height="400" loading="lazy" data-seed="${i + 1}">`
      : gradientSVG(i + 1);
    return `
    <a class="work-card" href="${esc(p.url)}" target="_blank" rel="noopener">
      <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${esc(host)}</span></div>
      <div class="work-media" data-k="work${p.id}">${thumb}<span class="work-tagline"><b>${esc(p.name)}</b></span></div>
      <div class="work-body">
        <p>${esc(p.desc)}</p>
        <div class="work-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
    </a>`;
  }).join("") + `
    <div class="work-soon"><div><b>Your industry next?</b>More demos on the way — or tell me what you need and I'll build it.</div></div>`;

  // Show a gradient if a preview image is missing
  $("workGrid").querySelectorAll("img[data-seed]").forEach((img) =>
    img.addEventListener("error", () => { img.outerHTML = gradientSVG(Number(img.dataset.seed)); }, { once: true }));
}

/* =====================================================================
   Render: packages
   ===================================================================== */
function renderPackages() {
  $("packageGrid").innerHTML = PACKAGES.map((p) => `
    <div class="package ${p.featured ? "featured" : ""}">
      <span class="package-tag">One flat price</span>
      <h3>${esc(p.name)}</h3>
      <p class="pkg-for">${esc(p.for)}</p>
      <div class="price">${money(p.price)}<small> one-time</small></div>
      <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="btn ${p.featured ? "btn-primary" : "btn-ghost"}" data-pkg="${p.id}">Add to cart</button>
    </div>`).join("");

  $("packageGrid").querySelectorAll("[data-pkg]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = PACKAGES.find((x) => x.id === b.dataset.pkg);
      if (!p) return;
      addToCart({
        id: "pkg-" + p.id,
        type: "package",
        typeLabel: "Website Package",
        name: p.name,
        price: p.price,
        priceDisplay: money(p.price),
        priceSuffix: "",
      });
    }));
}

/* =====================================================================
   Render: add-ons
   ===================================================================== */
function renderAddons() {
  $("addonList").innerHTML = ADDONS.map((a) => `
    <li>
      <span>${esc(a.name)}</span>
      <span class="addon-right">
        <b>${money(a.price)}</b>
        <button class="btn btn-ghost btn-sm addon-btn" data-addon="${esc(a.id)}">+ Add</button>
      </span>
    </li>`).join("");

  $("addonList").querySelectorAll("[data-addon]").forEach((b) =>
    b.addEventListener("click", () => {
      const a = ADDONS.find((x) => x.id === b.dataset.addon);
      if (!a) return;
      addToCart({
        id: a.id,
        type: "addon",
        typeLabel: "Add-on",
        name: a.name,
        price: a.price,
        priceDisplay: money(a.price),
        priceSuffix: "",
      });
    }));
}

/* =====================================================================
   Render: care plans
   ===================================================================== */
function renderCare() {
  $("careGrid").innerHTML = CARE.map((c) => `
    <div class="care-card ${c.featured ? "featured" : ""}">
      <h3>${esc(c.name)}</h3>
      <div class="price">${money(c.price)}<small> / month</small></div>
      <ul>${c.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="btn ${c.featured ? "btn-primary" : "btn-ghost"}" data-care="${c.id}">Add to cart</button>
    </div>`).join("");

  $("careGrid").querySelectorAll("[data-care]").forEach((b) =>
    b.addEventListener("click", () => {
      const c = CARE.find((x) => x.id === b.dataset.care);
      if (!c) return;
      addToCart({
        id: "care-" + c.id,
        type: "care",
        typeLabel: "Care Plan",
        name: c.name,
        price: c.price,
        priceDisplay: money(c.price),
        priceSuffix: "/ month",
      });
    }));
}

/* =====================================================================
   Modal open / close
   ===================================================================== */
const modal = $("checkoutModal");
function openModal() { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeCheckout() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
$("checkoutClose").addEventListener("click", closeCheckout);
modal.addEventListener("click", (e) => { if (e.target === modal) closeCheckout(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCheckout(); closeCartDrawer(); } });

/* =====================================================================
   Cart event listeners
   ===================================================================== */
$("cartBtn").addEventListener("click", openCartDrawer);
$("cartClose").addEventListener("click", closeCartDrawer);
$("cartOverlay").addEventListener("click", closeCartDrawer);
$("cartCheckoutBtn").addEventListener("click", handleCartCheckout);
$("cartConsultLink").addEventListener("click", () => {
  closeCartDrawer();
  $("contact").scrollIntoView({ behavior: "smooth" });
});

/* =====================================================================
   Contact form (real delivery via Web3Forms)
   ===================================================================== */
const KEY_PLACEHOLDER = "YOUR_WEB3FORMS_ACCESS_KEY";
$("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);
  const firstName = String(fd.get("name") || "there").split(" ")[0];
  const btn = form.querySelector('button[type="submit"]');

  if (!CONFIG.web3formsKey || CONFIG.web3formsKey === KEY_PLACEHOLDER) {
    const subject = encodeURIComponent(`New project request — ${fd.get("name") || ""}`);
    const body = encodeURIComponent(
      `Name: ${fd.get("name") || ""}\nEmail: ${fd.get("email") || ""}\nBusiness: ${fd.get("business") || ""}\n` +
      `Interested in: ${fd.get("package") || ""}\n\n${fd.get("message") || ""}`);
    window.location.href = `mailto:josh@powerstudiostorefront.com?subject=${subject}&body=${body}`;
    toast("Opening your email app to send your request…");
    return;
  }

  fd.append("access_key", CONFIG.web3formsKey);
  fd.append("subject", `🔔 NEW LEAD — ${fd.get("name") || "website"} (Power Studio Storefront)`);
  fd.append("from_name", "Power Studio Storefront");
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = "Sending…";
  toast("Sending your request…");
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fd,
    });
    const data = await res.json();
    if (res.ok && data.success) {
      form.reset();
      toast(`Thanks ${firstName} — got it! I'll reply within 1–2 business days.`);
      $("contactNote").textContent = "Request sent ✓ — I'll reply by email.";
    } else {
      throw new Error(data.message || "Send failed");
    }
  } catch (err) {
    toast("Couldn't send — please email josh@powerstudiostorefront.com directly.");
    $("contactNote").textContent = "Something went wrong sending the form. Email josh@powerstudiostorefront.com and I'll get back to you.";
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
});

/* =====================================================================
   Mobile nav + misc
   ===================================================================== */
const navToggle = $("navToggle"), navLinks = $("navLinks");
navToggle.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); navToggle.setAttribute("aria-expanded", o); });
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

document.querySelectorAll(".brand").forEach((b) =>
  b.addEventListener("click", (e) => {
    e.preventDefault();
    navLinks.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));

let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.remove("show"); setTimeout(() => (t.hidden = true), 250); }, 3000);
}

$("year").textContent = new Date().getFullYear();

/* =====================================================================
   Init
   ===================================================================== */
renderWork();
renderPackages();
renderAddons();
renderCare();
updateCartCount();
renderCartItems();
