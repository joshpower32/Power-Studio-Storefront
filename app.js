/* =====================================================================
   Power Studio — Freelancer storefront
   ---------------------------------------------------------------------
   Everything sellable is data-driven below. To ADD A NEW FRAMEWORK demo,
   add one entry to PORTFOLIO. To change pricing, edit PACKAGES / CARE /
   PHOTO / ADDONS. To take real payments, drop your Stripe Payment Link /
   PayPal.Me / e-transfer email into CONFIG.
   ===================================================================== */

const CONFIG = {
  web3formsKey: "118e9a29-bf8e-4f4b-b262-09ea5a1de6af",
  deposit: 99,
  // This Stripe link should be your $99 booking-deposit product in Stripe.
  stripeLink: "https://buy.stripe.com/fZucN7dxt5IF17CcdP9oc00",
  aboutPortraitImage: "assets/joshua-portrait.jpg",
  aboutPortraitQuery: "photographer with laptop portrait",
  // Founding-client launch offer: the website package fee is waived when a
  // package is paired with any care plan. Bump spotsTaken each time a
  // founding client signs on; when spotsTaken reaches spots (or you set
  // enabled: false) the promo bar, section, and cart waiver all turn off.
  founding: { enabled: true, spots: 5, spotsTaken: 1 },
};

/* ---------- Framework demos ---------- */
const PORTFOLIO = [
  { id: "fitness", name: "Fitness Studio", tagline: "Premium 3D build", url: "https://joshpower32.github.io/Fitness-Studio-Framework/",
    desc: "My premium tier: 3D animated hero, scroll effects, live class schedule, and membership tiers — for gyms, HIIT boxes, yoga studios, and trainers.",
    tags: ["3D / Premium", "Schedule", "Memberships"], preview: "https://joshpower32.github.io/Fitness-Studio-Framework/" },
  { id: "tattoo", name: "Tattoo Studio", tagline: "Premium 3D build", url: "https://joshpower32.github.io/Tattoo-Studio-Framework/",
    desc: "Premium tier: ink-dark 3D hero, a portfolio that filters by style, artist profiles, session rates, and a consult form that books work — for tattoo and piercing studios.",
    tags: ["3D / Premium", "Portfolio", "Consults"], preview: "https://joshpower32.github.io/Tattoo-Studio-Framework/" },
  { id: "medspa", name: "Medspa & Skin Clinic", tagline: "Premium 3D build", url: "https://joshpower32.github.io/Med-Spa-Framework/",
    desc: "Premium tier: silk-smooth 3D hero, a treatment finder that turns browsers into consult bookings, honest pricing, and memberships — for medspas, laser clinics, and injectors.",
    tags: ["3D / Premium", "Treatment finder", "Memberships"], preview: "https://joshpower32.github.io/Med-Spa-Framework/" },
  { id: "church", name: "Church & Community", tagline: "Premium 3D build", url: "https://joshpower32.github.io/Church-Framework/",
    desc: "Premium tier: candlelit 3D hero, a ministry finder that helps visitors find their place, plan-a-visit form, and giving — for churches, charities, and community organizations.",
    tags: ["3D / Premium", "Ministry finder", "Plan a visit"], preview: "https://joshpower32.github.io/Church-Framework/" },
  { id: "photography", name: "Photography Studio", tagline: "Creative portfolio", url: "https://joshpower32.github.io/Joes-Photography-Framework/",
    desc: "A bold, image-first site with a searchable gallery plus hire-me and contact pages — for photographers, videographers, and creatives.",
    tags: ["Gallery", "Creative"], preview: "https://joshpower32.github.io/Joes-Photography-Framework/" },
  { id: "realestate", name: "Real Estate Agent", tagline: "Agent site", url: "https://joshpower32.github.io/Real-Estate-Framework/",
    desc: "For real estate agents, salespeople, and interior decorators — property listings, mortgage calculator, and lead-capture forms that bring you buyer and seller leads.",
    tags: ["Listings", "Lead capture"], preview: "https://joshpower32.github.io/Real-Estate-Framework/" },
  { id: "flower", name: "Flower Shop", tagline: "Online store", url: "https://joshpower32.github.io/Flower-Shop-Framework/",
    desc: "A full e-commerce store with cart, checkout, and stock — for florists, bakeries, and any small shop selling online.",
    tags: ["E-commerce", "Cart & checkout"], preview: "https://joshpower32.github.io/Flower-Shop-Framework/" },
  { id: "restaurant", name: "Restaurant / Café", tagline: "Menu & reservations", url: "https://joshpower32.github.io/Restaurant-Framework/",
    desc: "Filterable menu with dietary tags, photo gallery, guest reviews, and online reservations — for restaurants, cafés, bistros, pizzerias, and food trucks.",
    tags: ["Menu", "Reservations"], preview: "https://joshpower32.github.io/Restaurant-Framework/" },
  { id: "creator", name: "Creator Portfolio", tagline: "Models & influencers", url: "https://joshpower32.github.io/Creator-Portfolio-Framework/",
    desc: "Photo & video gallery, social media links, product shop, and exclusive membership tiers — for models, creators, influencers, and photographers.",
    tags: ["Gallery", "Video", "Shop", "Socials"], preview: "https://joshpower32.github.io/Creator-Portfolio-Framework/" },
  { id: "barbershop", name: "Barbershop", tagline: "Booking & services", url: "https://joshpower32.github.io/Barbershop-Framework/",
    desc: "Gallery, barber profiles, online booking, and services — for barbershops, salons, and grooming professionals.",
    tags: ["Booking", "Services"], preview: "https://joshpower32.github.io/Barbershop-Framework/" },
  { id: "contractor", name: "Contractor / Trades", tagline: "Service business", url: "https://joshpower32.github.io/Contractor-Framework/",
    desc: "Project gallery, services, reviews, and a quote-request form — built for renovators, trades, and home services.",
    tags: ["Lead form", "Gallery"], preview: "https://joshpower32.github.io/Contractor-Framework/" },
  { id: "portfolio", name: "Portfolio & Resume", tagline: "Personal brand", url: "https://joshpower32.github.io/Portfolio-Resume-Framework/",
    desc: "A clean personal site with work gallery and résumé — for freelancers, creatives, and job seekers. 10 styles to choose from.",
    tags: ["Personal", "Multi-style"], preview: "https://joshpower32.github.io/Portfolio-Resume-Framework/" },
  { id: "car", name: "Car Dealership", tagline: "Inventory site", url: "https://joshpower32.github.io/Car-Dealership-Framework/",
    desc: "Searchable vehicle inventory, detail pages, and a live finance calculator — for dealers and private sellers.",
    tags: ["Inventory", "Calculator"], preview: "https://joshpower32.github.io/Car-Dealership-Framework/" },
];

/* ---------- Website packages ---------- */
const PACKAGES = [
  { id: "starter", name: "Starter Site", price: 599, for: "Portfolios, landing pages, simple one-page business sites.",
    stripeLink: "https://buy.stripe.com/7sYeVfctp4EBeYsfq19oc01",
    features: ["Single-page, mobile-friendly site", "Personalised from a demo you like", "Contact form", "Free hosting setup", "1 round of revisions", "Live in about 1 week"] },
  { id: "business", name: "Business Site", price: 1199, featured: true, for: "Contractors, agents, shops, restaurants — most local businesses.",
    stripeLink: "https://buy.stripe.com/9B68wR50X2wtaIc4Ln9oc02",
    features: ["Up to 5 sections / pages", "Custom design + your branding", "Gallery or listings", "Lead-capture forms", "Basic SEO setup", "2 rounds of revisions", "Live in about 2 weeks"] },
  { id: "commerce", name: "Commerce / Premium", price: 2400, priceSuffix: "+", for: "Online stores, bookings, and the premium treatment — 3D heroes, agency-grade animation.",
    stripeLink: "https://buy.stripe.com/8x2cN750Xb2Z03y2Df9oc03",
    features: ["Everything in Business", "3D animated hero + premium motion pass", "E-commerce or dynamic data", "Online payments setup", "Booking / accounts (Firebase)", "Priority build", "3 rounds of revisions"] },
];

/* ---------- Add-ons (id + priceNum added for cart) ---------- */
const ADDONS = [
  { id: "addon-photo",  name: "Custom photo session",      price: "$199",  priceNum: 199, stripeLink: "https://buy.stripe.com/9B63cx0KHfjf7w0b9L9oc04" },
  { id: "addon-logo",   name: "Logo & brand kit",          price: "$149",  priceNum: 149, stripeLink: "https://buy.stripe.com/4gMeVf3WT6MJg2w4Ln9oc05" },
  { id: "addon-page",   name: "Extra page / section",      price: "$99",   priceNum: 99,  stripeLink: "https://buy.stripe.com/dRm14pdxtgnj5nS3Hj9oc06" },
  { id: "addon-copy",   name: "Copywriting (per page)",    price: "$69",   priceNum: 69,  stripeLink: "https://buy.stripe.com/6oU00ldxt7QN9E81zb9oc07" },
  { id: "addon-domain", name: "Domain setup (1st yr incl.)",price: "$39",  priceNum: 39,  stripeLink: "https://buy.stripe.com/eVqfZjeBxc736rW0v79oc08" },
  { id: "addon-rush",   name: "Rush delivery",             price: "+$200", priceNum: 200, stripeLink: "https://buy.stripe.com/00w8wR6515IF3fKelX9oc09" },
];

/* ---------- Care plans ---------- */
const CARE = [
  { id: "basic", name: "Care Basic", price: 29,
    stripeLink: "https://buy.stripe.com/9B6aEZ3WT4EB8A4a5H9oc0a",
    features: ["Hosting & domain management", "Security & software updates", "Up to 30 min of edits / month", "Email support"] },
  { id: "plus", name: "Care Plus", price: 59, featured: true,
    stripeLink: "https://buy.stripe.com/3cI00l0KHdb74jO7Xz9oc0b",
    features: ["Everything in Basic", "1 hour of content updates / month", "Monthly analytics snapshot", "Priority support"] },
  { id: "pro", name: "Care Pro", price: 99,
    stripeLink: "https://buy.stripe.com/fZu6oJ8d9gnj9E8cdP9oc0c",
    features: ["Everything in Plus", "Store / listing management", "Quarterly photo refresh", "Ongoing SEO & speed tuning"] },
];

/* ---------- Photography (priceNum added for cart) ---------- */
const PHOTO = [
  { id: "realestate", name: "Real estate photos",    price: "$199", priceNum: 199, unit: "/ property",
    stripeLink: "https://buy.stripe.com/dRm14p50Xb2Z9E891D9oc0e",
    desc: "Up to 25 edited photos, next-day delivery. Perfect for agents and rentals.", query: "real estate interior bright" },
  { id: "business",   name: "Business & product",    price: "$249", priceNum: 249, unit: "half-day",
    stripeLink: "https://buy.stripe.com/28E6oJ0KH2wtg2w0v79oc0f",
    desc: "On-site shoot, ~30 edited photos of your space, team, or products.", query: "product photography" },
  { id: "portrait",   name: "Portraits & headshots", price: "$149", priceNum: 149, unit: "session",
    stripeLink: "https://buy.stripe.com/eVq14p795fjfbMg3Hj9oc0g",
    desc: "30-minute session, 5 professionally edited images. Great for LinkedIn.", query: "professional headshot portrait" },
  { id: "event",      name: "Event coverage",        price: "$99",  priceNum: 99,  unit: "/ hour",
    stripeLink: "https://buy.stripe.com/9B65kFgJF4EB8A4cdP9oc0h",
    desc: "Openings, parties, and community events. 2-hour minimum.", query: "event photography party" },
];

/* ---------- Marketing & branding (priceNum added for cart) ----------
   The same treatment as PowerStudio's own logo, cards, and lockscreen kit,
   for clients. No Stripe links yet: falls back to the deposit checkout. */
const MARKETING = [
  { id: "logo",    name: "Logo & brand kit",       price: "$149", priceNum: 149, unit: "one-time",
    desc: "Custom logo, colour palette, and font pairing — files sized for web, print, and social.", query: "logo design sketch" },
  { id: "cards",   name: "Business cards",         price: "$79",  priceNum: 79,  unit: "design",
    desc: "Double-sided card design with print-ready files, plus a digital card for your phone.", query: "business card design" },
  { id: "social",  name: "Social media kit",       price: "$129", priceNum: 129, unit: "one-time",
    desc: "Facebook, Instagram, and Google Business profile + cover graphics and 6 post templates.", query: "social media marketing phone" },
  { id: "signs",   name: "Yard signs & decals",    price: "$89",  priceNum: 89,  unit: "design",
    desc: "Lawn sign, vehicle magnet, or decal design — print-ready for any local print shop.", query: "yard sign design print" },
  { id: "brandbundle", name: "Brand starter bundle", price: "$299", priceNum: 299, unit: "save ~$60", featured: true,
    desc: "Logo & brand kit + business cards + social media kit. Everything a new business needs to look established.", query: "branding stationery mockup" },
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

/* ---------- Demo photos: pinned Pexels shots, keyed by `query` ----------
   Direct image URLs load with the page — no API call, no key, no pop-in.
   To change a photo: browse pexels.com, copy the image address, paste here. */
const PEXELS_PHOTOS = {
  "photographer camera": { u: "https://images.pexels.com/photos/6182/man-hands-photographer-cameras.jpg", p: "Karolina Grabowska" },
  "real estate house keys": { u: "https://images.pexels.com/photos/34134899/pexels-photo-34134899.jpeg", p: "Jakub Zerdzicki" },
  "flower shop bouquet": { u: "https://images.pexels.com/photos/35855712/pexels-photo-35855712.jpeg", p: "ilayda 0700" },
  "home renovation construction": { u: "https://images.pexels.com/photos/36035073/pexels-photo-36035073.jpeg", p: "Valentin Ivantsov" },
  "creative workspace desk": { u: "https://images.pexels.com/photos/6925033/pexels-photo-6925033.jpeg", p: "Pavel Danilyuk" },
  "car dealership cars": { u: "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg", p: "Pixabay" },
  "real estate interior bright": { u: "https://images.pexels.com/photos/10267196/pexels-photo-10267196.jpeg", p: "Gustavo Galeano Maz" },
  "product photography": { u: "https://images.pexels.com/photos/30408335/pexels-photo-30408335.jpeg", p: "Ahimsa -  OM" },
  "professional headshot portrait": { u: "https://images.pexels.com/photos/33605541/pexels-photo-33605541.jpeg", p: "Tochukwu  Ekeh" },
  "event photography party": { u: "https://images.pexels.com/photos/15864911/pexels-photo-15864911.jpeg", p: "Danik Prihodko" },
  "photographer with laptop portrait": { u: "https://images.pexels.com/photos/35933268/pexels-photo-35933268.jpeg", p: "Aidem Studios" },
  "logo design sketch": { u: "https://images.pexels.com/photos/2324808/pexels-photo-2324808.jpeg", p: "Kelvin Valerio" },
  "business card design": { u: "https://images.pexels.com/photos/5706020/pexels-photo-5706020.jpeg", p: "Kaboompics.com" },
  "social media marketing phone": { u: "https://images.pexels.com/photos/6956303/pexels-photo-6956303.jpeg", p: "Eva Bronzini" },
  "yard sign design print": { u: "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg", p: "Kaboompics.com" },
  "branding stationery mockup": { u: "https://images.pexels.com/photos/8970685/pexels-photo-8970685.jpeg", p: "Ann Poan" },
};
// Size an image via Pexels CDN params (w = target width in px)
const px = (u, w) => `${u}?auto=compress&cs=tinysrgb&w=${w}`;

function media(item, seed, alt) {
  const ph = PEXELS_PHOTOS[item.query];
  if (ph) return `<img src="${esc(px(ph.u, 640))}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML = gradientSVG(${seed})">`;
  return gradientSVG(seed);
}

/* =====================================================================
   Founding-client offer
   ===================================================================== */
function foundingSpotsLeft() {
  const f = CONFIG.founding;
  return f && f.enabled ? Math.max(0, f.spots - (f.spotsTaken || 0)) : 0;
}
const foundingActive = () => foundingSpotsLeft() > 0;

/* =====================================================================
   Cart
   ===================================================================== */
let cart = JSON.parse(localStorage.getItem("ps_cart") || "[]");

/* Single source of truth for cart math — used by the drawer totals, the
   checkout button, and the deposit modal so the numbers never disagree.
   Founding offer waives the package fee (needs package + care plan in the
   cart) and replaces the $50 web+photo bundle discount. */
function cartPricing() {
  const pkg = cart.find((i) => i.type === "package");
  const careItem = cart.find((i) => i.type === "care");
  const nonCare = cart.filter((i) => i.type !== "care");
  const subtotal = nonCare.reduce((s, i) => s + (i.price || 0), 0);
  const hasPhoto = cart.some((i) => i.type === "photo");
  const foundingApplied = foundingActive() && !!pkg && !!careItem;
  const foundingEligible = foundingActive() && !!pkg && !careItem;
  const foundingWaiver = foundingApplied ? (pkg.price || 0) : 0;
  const bundleDiscount = (!foundingApplied && pkg && hasPhoto) ? 50 : 0;
  const projectTotal = Math.max(0, subtotal - foundingWaiver - bundleDiscount);
  return { pkg, careItem, nonCare, subtotal, hasPhoto, foundingApplied, foundingEligible, foundingWaiver, bundleDiscount, projectTotal };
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
  badge.textContent = n;
  badge.hidden = n === 0;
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

  const { nonCare, careItem, subtotal, foundingApplied, foundingEligible, foundingWaiver, bundleDiscount, projectTotal } = cartPricing();

  const totalsEl = $("cartTotals");
  if (totalsEl) {
    let html = "";
    if (nonCare.length > 0) {
      html += `<div class="cart-total-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>`;
    }
    if (foundingApplied) {
      html += `<div class="cart-total-row cart-discount-row"><span>◆ Founding offer <small>(package fee waived)</small></span><span>−${money(foundingWaiver)}</span></div>`;
    }
    if (foundingEligible) {
      html += `<div class="cart-hint-row">◆ Add any care plan to claim the <a href="#founding">founding offer</a> — your package fee gets waived</div>`;
    }
    if (bundleDiscount) {
      html += `<div class="cart-total-row cart-discount-row"><span>◆ Bundle discount <small>(web + photo)</small></span><span>−$${bundleDiscount}</span></div>`;
    }
    if (careItem) {
      html += `<div class="cart-total-row cart-care-row"><span>${esc(careItem.name)} <em style="font-size:.76rem;color:var(--muted);font-style:normal">(monthly)</em></span><span>${money(careItem.price)}<small style="font-size:.72rem;color:var(--muted)">/mo</small></span></div>`;
    }
    if (nonCare.length > 0) {
      html += `<div class="cart-grand-total"><span>Total</span><span>${money(projectTotal)}</span></div>`;
    }
    totalsEl.innerHTML = html;
    const hintLink = totalsEl.querySelector(".cart-hint-row a");
    if (hintLink) hintLink.addEventListener("click", closeCartDrawer);
  }

  updateCheckoutButton();
}

function updateCheckoutButton() {
  const btn = $("cartCheckoutBtn");
  const note = $("cartCheckoutNote");
  if (!btn) return;

  const hasPackage = cart.some((i) => i.type === "package");
  const hasPhoto = cart.some((i) => i.type === "photo");
  const hasCare = cart.some((i) => i.type === "care");
  const hasAddon = cart.some((i) => i.type === "addon");
  const onlyCare = hasCare && !hasPackage && !hasPhoto && !hasAddon;

  if (hasPackage || hasPhoto) {
    const { foundingApplied, bundleDiscount, projectTotal } = cartPricing();
    btn.textContent = `Reserve — pay ${money(CONFIG.deposit)} deposit`;
    btn.dataset.mode = "deposit";
    if (note) {
      note.textContent = foundingApplied && projectTotal === 0
        ? `Founding offer applied — the ${money(CONFIG.deposit)} deposit is your entire build cost`
        : foundingApplied
          ? `Founding offer applied — ${money(CONFIG.deposit)} deposit goes toward your ${money(projectTotal)} balance (package fee waived)`
          : `${money(CONFIG.deposit)} deposit applied to your ${money(projectTotal)} total${bundleDiscount ? ` (incl. $${bundleDiscount} bundle saving)` : ""}`;
    }
  } else if (onlyCare) {
    const careItem = cart.find((i) => i.type === "care");
    btn.textContent = `Subscribe to ${careItem.name} →`;
    btn.dataset.mode = "care";
    if (note) note.textContent = "Billed monthly · cancel anytime";
  } else {
    btn.textContent = "Book a free consult";
    btn.dataset.mode = "consult";
    if (note) note.textContent = "Add a package or photo session to get a price";
  }
}

function handleCartCheckout() {
  const mode = $("cartCheckoutBtn")?.dataset.mode;
  if (mode === "deposit") {
    closeCartDrawer();
    openCartDepositModal();
  } else if (mode === "care") {
    const careItem = cart.find((i) => i.type === "care");
    if (careItem?.stripeLink) window.open(careItem.stripeLink, "_blank", "noopener");
  } else {
    closeCartDrawer();
    $("contact").scrollIntoView({ behavior: "smooth" });
  }
}

function openCartDepositModal() {
  const { pkg, nonCare, hasPhoto, foundingApplied, foundingWaiver, bundleDiscount, projectTotal } = cartPricing();
  const hasBundle = bundleDiscount > 0;
  const discount = bundleDiscount;
  const isPhotoOnly = !pkg && hasPhoto;

  const itemRows = cart.map((i) => {
    const isCare = i.type === "care";
    return `<div class="co-line${isCare ? " co-care-line" : ""}">
      <span>${esc(i.name)}${isCare ? ` <small class="co-care-tag">(subscription — set up after launch)</small>` : ""}</span>
      <span>${esc(i.priceDisplay)}${i.priceSuffix ? ` <small>${esc(i.priceSuffix)}</small>` : ""}</span>
    </div>`;
  }).join("");

  const bundleRow = hasBundle
    ? `<div class="co-line co-discount-line"><span>◆ Bundle discount <small>(web + photo · travel incl.)</small></span><span class="co-discount-amt">−$${discount}</span></div>`
    : "";

  const foundingRow = foundingApplied
    ? `<div class="co-line co-discount-line"><span>◆ Founding client offer <small>(package fee waived)</small></span><span class="co-discount-amt">−${money(foundingWaiver)}</span></div>`
    : "";

  const foundingNote = foundingApplied
    ? ` <b>Founding offer applied:</b> your package fee is waived — you cover the deposit, your domain at cost (~$20/yr), and your care plan monthly (3-month minimum, then cancel anytime). All I ask is an honest Google review once your site is live.`
    : "";

  $("checkoutBody").innerHTML = `
    <div class="co-head">
      <h3>${isPhotoOnly ? "Book your session" : "Reserve your project"}</h3>
      <p class="muted">Pay a small deposit to lock in your spot — it's fully credited to your total. I'll confirm next steps within 1–2 business days.</p>
    </div>
    <div class="co-contact-row">
      <div class="field"><label>Your name<input id="coName" name="name" required placeholder="Jane Smith" autocomplete="name"></label></div>
      <div class="field"><label>Your email<input id="coEmail" type="email" name="email" required placeholder="jane@example.com" autocomplete="email"></label></div>
    </div>
    <div class="co-sum">
      ${itemRows}
      ${foundingRow}
      ${bundleRow}
      ${nonCare.length > 0 ? `<div class="co-line co-total"><span>Project total</span><b>${money(projectTotal)}</b></div>` : ""}
      <div class="co-line co-total"><span>Pay now to reserve</span><b class="co-deposit-b">${money(CONFIG.deposit)}</b></div>
    </div>
    <div class="co-pay">
      <button class="btn btn-primary btn-block" id="coPayBtn">Pay ${money(CONFIG.deposit)} deposit →</button>
    </div>
    <p class="co-note" id="coNote">Your order summary is emailed to us the moment you click — so I know exactly what you want before your deposit lands. Deposit credited to your total.${foundingNote} No HST. Stripe-secured. <a href="#policies" id="coPolicies">Refund policy</a>.</p>
    <p class="co-or">Not ready? <a href="#contact" id="coConsult">Book a free 15-min consult instead →</a></p>`;

  $("coPayBtn").addEventListener("click", async () => {
    const nameEl = $("coName");
    const emailEl = $("coEmail");
    const nameVal = nameEl.value.trim();
    const emailVal = emailEl.value.trim();

    if (!nameVal) { nameEl.style.borderColor = "var(--brand)"; nameEl.focus(); toast("Please enter your name."); return; }
    if (!emailVal || !emailEl.validity.valid) { emailEl.style.borderColor = "var(--brand)"; emailEl.focus(); toast("Please enter a valid email address."); return; }
    nameEl.style.borderColor = ""; emailEl.style.borderColor = "";

    const btn = $("coPayBtn");
    btn.disabled = true;
    btn.textContent = "Sending order summary…";

    // Build plain-text cart summary for the email
    const cartLines = cart.map((i) => {
      const suffix = i.priceSuffix ? ` ${i.priceSuffix}` : "";
      const note = i.type === "care" ? " (subscription — billed separately after launch)" : "";
      return `  • ${i.typeLabel}: ${i.name} — ${i.priceDisplay}${suffix}${note}`;
    }).join("\n");
    const discountLine = hasBundle ? `\n  🎉 Bundle discount (web + photo, travel within Hamilton incl.) — −$50` : "";
    const foundingEmailLine = foundingApplied
      ? `\n  ⭐ FOUNDING CLIENT OFFER — package fee waived (−${money(foundingWaiver)}). Invoice only the domain at cost + their care plan (3-month minimum). Ask for a Google review + referral at launch, then bump CONFIG.founding.spotsTaken.`
      : "";
    const balanceLine = nonCare.length > 0
      ? `\nBalance to invoice after deposit: ${money(Math.max(0, projectTotal - CONFIG.deposit))}`
      : "";
    const emailBody =
      `New $${CONFIG.deposit} booking deposit incoming via Stripe.\n\n` +
      `Customer: ${nameVal}\nEmail: ${emailVal}\n\n` +
      `Order summary:\n${cartLines}${foundingEmailLine}${discountLine}\n` +
      `${nonCare.length > 0 ? `\nProject total (excl. care plan): ${money(projectTotal)}` : ""}` +
      `\nDeposit paid via Stripe: ${money(CONFIG.deposit)}` +
      `${balanceLine}\n\n` +
      `Follow up with ${nameVal.split(" ")[0]} at ${emailVal} within 1–2 business days.`;

    // Fire Web3Forms email — don't block Stripe redirect if it fails
    try {
      const fd = new FormData();
      fd.append("access_key", CONFIG.web3formsKey);
      fd.append("subject", `🔔 NEW DEPOSIT ORDER — ${nameVal} (Power Studio)`);
      fd.append("from_name", "Power Studio Storefront");
      fd.append("name", nameVal);
      fd.append("email", emailVal);
      fd.append("message", emailBody);
      await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: fd });
    } catch (_) { /* email failure shouldn't stop the payment */ }

    // Open Stripe in a new tab
    window.open(CONFIG.stripeLink, "_blank", "noopener");

    // Confirm state in modal
    btn.textContent = "✓ Order received — complete payment in the new tab";
    btn.style.cssText = "background:var(--brand-dark);cursor:default";
    const noteEl = $("coNote");
    if (noteEl) noteEl.innerHTML = `Thanks ${esc(nameVal.split(" ")[0])}! I've got your order summary. Complete your ${money(CONFIG.deposit)} deposit in the new Stripe tab and I'll follow up within 1–2 business days.`;

    // Clear cart and close modal after a moment
    setTimeout(() => {
      cart = []; saveCart(); updateCartCount(); renderCartItems();
      closeCheckout();
      toast("Deposit initiated! I'll be in touch soon.");
    }, 3500);
  });

  $("coConsult").addEventListener("click", () => { closeCheckout(); $("contact").scrollIntoView({ behavior: "smooth" }); });
  $("coPolicies").addEventListener("click", closeCheckout);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

/* =====================================================================
   Render: work demos
   ===================================================================== */
function renderWork() {
  $("workGrid").innerHTML = PORTFOLIO.map((p, i) => {
    const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const thumb = p.preview
      ? `<iframe src="${esc(p.preview)}" title="${esc(p.name)} live preview" loading="lazy" scrolling="no" tabindex="-1" aria-hidden="true"></iframe>`
      : p.image
        ? `<img src="${esc(p.image)}" alt="Live preview of the ${esc(p.name)} demo site" loading="lazy">`
        : media(p, i + 1, p.name);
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
}

/* =====================================================================
   Render: packages
   ===================================================================== */
function renderPackages() {
  $("packageGrid").innerHTML = PACKAGES.map((p) => `
    <div class="package ${p.featured ? "featured" : ""}">
      ${p.featured ? `<span class="package-tag">Most popular</span>` : ""}
      <h3>${esc(p.name)}</h3>
      <p class="pkg-for">${esc(p.for)}</p>
      <div class="price">${money(p.price)}<small>${p.priceSuffix || ""}</small></div>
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
        priceDisplay: money(p.price) + (p.priceSuffix || ""),
        priceSuffix: "",
        stripeLink: p.stripeLink,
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
        <b>${esc(a.price)}</b>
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
        price: a.priceNum,
        priceDisplay: a.price,
        priceSuffix: "",
        stripeLink: a.stripeLink,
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
        stripeLink: c.stripeLink,
      });
    }));
}

/* =====================================================================
   Render: photography
   ===================================================================== */
function renderPhoto() {
  $("photoGrid").innerHTML = PHOTO.map((p, i) => `
    <div class="photo-card">
      <div class="photo-media" data-k="photo${p.id}">${media(p, i + 1, p.name)}</div>
      <div class="photo-body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <span class="photo-price">${esc(p.price)} <small style="font-size:.7rem;color:var(--muted)">${esc(p.unit)}</small></span>
        <button class="btn btn-ghost btn-sm btn-block" data-photo="${p.id}">Add to cart</button>
      </div>
    </div>`).join("");

  $("photoGrid").querySelectorAll("[data-photo]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = PHOTO.find((x) => x.id === b.dataset.photo);
      if (!p) return;
      addToCart({
        id: "photo-" + p.id,
        type: "photo",
        typeLabel: "Photography",
        name: p.name,
        price: p.priceNum,
        priceDisplay: p.price,
        priceSuffix: p.unit,
        stripeLink: p.stripeLink,
      });
    }));
}

/* =====================================================================
   Render: marketing & branding
   ===================================================================== */
function renderMarketing() {
  $("marketingGrid").innerHTML = MARKETING.map((m, i) => `
    <div class="photo-card${m.featured ? " featured" : ""}">
      <div class="photo-media" data-k="mkt${m.id}">${media(m, i + 6, m.name)}</div>
      <div class="photo-body">
        <h3>${esc(m.name)}${m.featured ? ' <span style="font-size:.65rem;color:var(--gold,#c9a227);letter-spacing:.08em;text-transform:uppercase;">◆ Best value</span>' : ""}</h3>
        <p>${esc(m.desc)}</p>
        <span class="photo-price">${esc(m.price)} <small style="font-size:.7rem;color:var(--muted)">${esc(m.unit)}</small></span>
        <button class="btn btn-ghost btn-sm btn-block" data-marketing="${m.id}">Add to cart</button>
      </div>
    </div>`).join("");

  $("marketingGrid").querySelectorAll("[data-marketing]").forEach((b) =>
    b.addEventListener("click", () => {
      const m = MARKETING.find((x) => x.id === b.dataset.marketing);
      if (!m) return;
      addToCart({
        id: "marketing-" + m.id,
        type: "marketing",
        typeLabel: "Branding",
        name: m.name,
        price: m.priceNum,
        priceDisplay: m.price,
        priceSuffix: m.unit,
      });
    }));
}

/* =====================================================================
   Checkout / deposit modal (kept for cart and legacy single-item flow)
   ===================================================================== */
const modal = $("checkoutModal");
function openCheckout(item) {
  if (!item) return;
  const isPhoto = !!item.isPhoto;
  $("checkoutBody").innerHTML = `
    <div class="co-head"><h3>${isPhoto ? "Book" : "Reserve"}: ${esc(item.name)}</h3>
      <p class="muted">${isPhoto
        ? "Pay a small deposit to request your session. I'll confirm a date that works for both of us by email — and the deposit comes off your total."
        : "Pay a small deposit to book your spot — it's applied to your total."}</p></div>
    <div class="co-sum">
      <div class="co-line"><span>${esc(item.name)}</span><span>${esc(item.priceLabel)}</span></div>
      <div class="co-line"><span>Booking deposit (applied to total)</span><span>${money(CONFIG.deposit)}</span></div>
      <div class="co-line co-total"><span>Pay now to ${isPhoto ? "request your session" : "reserve"}</span><b>${money(CONFIG.deposit)}</b></div>
    </div>
    <div class="co-pay">
      <a class="btn btn-primary btn-block" href="${esc(item.stripeLink || CONFIG.stripeLink)}" target="_blank" rel="noopener">Pay Now</a>
    </div>
    <p class="co-note">${isPhoto
      ? "After your deposit I'll reach out to lock in a date. "
      : "Balance invoiced as the project progresses. The deposit reserves your spot and is fully credited to your total. "}Prices in CAD — no HST charged (small supplier). Payments are processed securely by Stripe. See <a href="#policies" id="coPolicies">deposits, taxes &amp; refunds</a>.</p>
    <p class="co-or">Not ready? <a href="#contact" id="coConsult">${isPhoto ? "Ask a question first →" : "Book a free consult instead →"}</a></p>`;
  $("coConsult").addEventListener("click", () => {
    closeCheckout();
    $("contactPackage").value = isPhoto ? "Photography only" : item.name;
    $("contact").scrollIntoView({ behavior: "smooth" });
  });
  $("coPolicies").addEventListener("click", closeCheckout);
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
}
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
      `Interested in: ${fd.get("package") || ""}\nBudget: ${fd.get("budget") || ""}\n\n${fd.get("message") || ""}`);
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
      $("contactNote").textContent = "Request sent ✓ — check your email for my reply soon.";
    } else {
      throw new Error(data.message || "Send failed");
    }
  } catch (err) {
    toast("Couldn't send — please email josh@powerstudiostorefront.com directly.");
    $("contactNote").textContent = "Something went wrong sending the form. Email josh@powerstudiostorefront.com and I'll get right back to you.";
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
renderPhoto();
renderMarketing();
updateCartCount();
renderCartItems();
(() => {
  const ph = PEXELS_PHOTOS[CONFIG.aboutPortraitQuery];
  const url = CONFIG.aboutPortraitImage || (ph ? px(ph.u, 800) : null);
  if (url) $("aboutPortrait").style.backgroundImage = `url("${url}")`;
})();
(() => {
  // Founding offer: reveal the promo bar + section while spots remain
  if (!foundingActive()) return;
  const left = foundingSpotsLeft();
  document.querySelectorAll("[data-founding-total]").forEach((el) => (el.textContent = CONFIG.founding.spots));
  $("foundingBarSpots").textContent = `${left} of ${CONFIG.founding.spots} spots left.`;
  $("foundingSpotsLeft").textContent = `Only ${left} of ${CONFIG.founding.spots} founding spots left.`;
  $("foundingBar").hidden = false;
  $("founding").hidden = false;
})();
