/* Nordhandel24 – shared layout, i18n, cart and page rendering (no framework, no build step). */
(function () {
  const S = NH.SHOP;

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- language ---------- */
  const qs = new URLSearchParams(location.search);
  let lang = qs.get("lang") || store.get("nh_lang", null) ||
    ((navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en");
  if (!NH.I18N[lang]) lang = "de";
  store.set("nh_lang", lang);
  document.documentElement.lang = lang;
  const T = NH.I18N[lang];
  const t = (k, ...a) => (typeof T[k] === "function" ? T[k](...a) : T[k] ?? k);

  /* ---------- helpers ---------- */
  const fmt = (n) => new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-IE", { style: "currency", currency: "EUR" }).format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cat = (id) => NH.CATEGORIES.find((c) => c.id === id);
  const prod = (id) => NH.PRODUCTS.find((p) => p.id === id);
  const pName = (p) => p[lang].name;
  const $ = (sel, root = document) => root.querySelector(sel);

  /* ---------- icons (inline SVG, stroke-based) ---------- */
  const ICON = {
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    watch: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1.5 1.5"/>',
    laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
    gamepad: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r=".8"/><circle cx="18" cy="13" r=".8"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
    audio: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="5" height="7" rx="1.5"/><rect x="17" y="14" width="5" height="7" rx="1.5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    truck: '<path d="M1 5h13v11H1zM14 9h4l4 4v3h-8"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    star: '<path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/>',
    tel: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const icon = (n, cls = "ic") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ""}</svg>`;

  /* product "image": coloured tile with category icon until real photos exist */
  const HUES = { handy: 210, smartwatch: 265, computer: 195, haushalt: 28, elektro: 48, gaming: 330, foto: 160, audio: 0 };
  const thumb = (p, big) => {
    if (p.img) return `<img src="${esc(p.img)}" alt="${esc(pName(p))}" loading="lazy">`;
    const h = HUES[p.cat] ?? 210;
    return `<div class="ph${big ? " ph-big" : ""}" style="--h:${h}">${icon(cat(p.cat).icon, "ph-ic")}<span>${esc(p.brand)}</span></div>`;
  };
  const link = (path, params = {}) => {
    const u = new URLSearchParams(params);
    return path + (u.toString() ? "?" + u : "");
  };

  /* ---------- cart ---------- */
  const Cart = {
    items() { return store.get("nh_cart", []); },
    save(items) { store.set("nh_cart", items); renderCartBadge(); },
    add(id, qty = 1) {
      const it = this.items(); const f = it.find((x) => x.id === id);
      if (f) f.qty += qty; else it.push({ id, qty });
      this.save(it);
    },
    setQty(id, qty) { this.save(this.items().map((x) => (x.id === id ? { ...x, qty: Math.max(1, qty) } : x))); },
    remove(id) { this.save(this.items().filter((x) => x.id !== id)); },
    count() { return this.items().reduce((a, b) => a + b.qty, 0); },
    subtotal() { return this.items().reduce((a, b) => a + (prod(b.id)?.price || 0) * b.qty, 0); }
  };
  function renderCartBadge() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = Cart.count()));
    document.querySelectorAll("[data-cart-total]").forEach((el) => (el.textContent = fmt(Cart.subtotal())));
  }

  function toast(msg) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------- layout ---------- */
  function header() {
    const other = lang === "de" ? "en" : "de";
    const u = new URLSearchParams(location.search); u.set("lang", other);
    return `
    <div class="topbar"><div class="wrap topbar-in">
      <div class="topbar-l">
        <a href="${link("/rechtliches.html", { p: "versand" })}">${t("orderStatus")}</a>
        <a href="${link("/rechtliches.html", { p: "widerruf" })}">${t("returns")}</a>
      </div>
      <div class="topbar-r">
        <a href="tel:${S.phone.replace(/[^+\d]/g, "")}">${icon("tel")} ${S.phone}</a>
        <a href="mailto:${S.email}">${icon("mail")} ${S.email}</a>
        <a href="${link("/rechtliches.html", { p: "kontakt" })}">${t("service")}</a>
        <a class="lang" href="?${u}" aria-label="Language">${lang === "de" ? "🇩🇪 DE" : "🇬🇧 EN"} <span>→ ${other.toUpperCase()}</span></a>
      </div>
    </div></div>
    <header class="hdr"><div class="wrap hdr-in">
      <button class="burger" aria-label="${t("menu")}" data-burger>${icon("menu")}</button>
      <a class="logo" href="/" aria-label="Nordhandel24">
        <span class="logo-mark">N</span><span class="logo-txt">nordhandel<b>24</b></span>
      </a>
      <form class="search" action="/kategorie.html" role="search">
        <input name="q" type="search" placeholder="${t("search")}" value="${esc(qs.get("q") || "")}" aria-label="${t("search")}">
        <button type="submit" aria-label="${t("searchBtn")}">${icon("search")}</button>
      </form>
      <a class="cartbtn" href="/warenkorb.html">
        <span class="cart-ic">${icon("cart")}<i data-cart-count>0</i></span>
        <span class="cart-txt"><small>${t("cart").toUpperCase()}</small><b data-cart-total>${fmt(0)}</b></span>
      </a>
    </div></header>
    <nav class="catnav" data-catnav><div class="wrap catnav-in">
      ${NH.CATEGORIES.map((c) => `<a href="${link("/kategorie.html", { c: c.id })}" class="${qs.get("c") === c.id ? "on" : ""}">${c[lang]}</a>`).join("")}
      <a class="hot" href="${link("/kategorie.html", { c: "deals" })}">${t("campaign")}</a>
    </div></nav>`;
  }

  function footer() {
    const L = (p) => `<li><a href="${link("/rechtliches.html", { p })}">${t(p)}</a></li>`;
    return `
    <section class="newsletter"><div class="wrap nl-in">
      <div><h3>${t("newsletter")}</h3><p>${t("newsletterText")}</p></div>
      <form data-newsletter><input type="email" required placeholder="${t("email")}" aria-label="${t("email")}"><button class="btn">${t("subscribe")}</button></form>
    </div></section>
    <footer class="ftr"><div class="wrap ftr-grid">
      <div>
        <a class="logo logo-inv" href="/"><span class="logo-mark">N</span><span class="logo-txt">nordhandel<b>24</b></span></a>
        <p class="muted">${t("aboutText").split(". ")[0]}.</p>
      </div>
      <div><h4>${t("customer")}</h4><ul>${L("kontakt")}${L("faq")}${L("versand")}${L("widerruf")}</ul></div>
      <div><h4>${t("info")}</h4><ul>${L("impressum")}${L("agb")}${L("datenschutz")}</ul></div>
      <div><h4>${t("payment")}</h4>
        <div class="pay">${["PayPal", "Visa", "Mastercard", "Klarna", "Apple Pay", "SEPA"].map((x) => `<span>${x}</span>`).join("")}</div>
        <h4 style="margin-top:18px">${t("shippingWith")}</h4><div class="pay"><span>DHL</span><span>Deutsche Post</span></div>
      </div>
    </div>
    <div class="wrap ftr-bot"><span>© ${new Date().getFullYear()} ${S.name} · ${S.domain}</span><span>${t("rights")}</span></div>
    </footer>
    <div class="cookie" data-cookie hidden><p>${t("cookieText")} <a href="${link("/rechtliches.html", { p: "datenschutz" })}">${t("datenschutz")}</a></p><button class="btn btn-sm" data-cookie-ok>${t("ok")}</button></div>`;
  }

  const uspBar = () => `
    <section class="usps"><div class="wrap usps-in">
      ${[["truck", "usp1"], ["undo", "usp2"], ["star", "usp3"], ["bolt", "usp4"]].map(([i, k]) =>
        `<div class="usp">${icon(i)}<div><b>${t(k)}</b><small>${t(k + "s")}</small></div></div>`).join("")}
    </div></section>`;

  /* ---------- product card ---------- */
  function stars(r) {
    const full = Math.round(r);
    return `<span class="stars" aria-label="${r} / 5">${"★".repeat(full)}<span class="off">${"★".repeat(5 - full)}</span></span>`;
  }
  function card(p) {
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return `
    <article class="card">
      <a class="card-img" href="${link("/produkt.html", { id: p.id })}">${off ? `<span class="badge">-${off}%</span>` : ""}${thumb(p)}</a>
      <div class="card-body">
        <small class="brand">${esc(p.brand)}</small>
        <a class="card-title" href="${link("/produkt.html", { id: p.id })}">${esc(pName(p))}</a>
        <div class="rating">${stars(p.rating)} <small>(${p.reviews})</small></div>
        <div class="price-row"><span class="price${off ? " sale" : ""}">${fmt(p.price)}</span>${off ? `<s>${fmt(p.old)}</s>` : ""}</div>
        <div class="stock ${p.stock < 25 ? "low" : ""}">● ${p.stock < 25 ? t("lowStock", p.stock) : t("inStock")}</div>
        <button class="btn btn-buy" data-add="${p.id}">${icon("cart")} ${t("addToCart")}</button>
      </div>
    </article>`;
  }
  const grid = (list) => list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">${t("noResults")}</p>`;
  const sectionHead = (title, href) => `<div class="sec-head"><h2>${title}</h2>${href ? `<a href="${href}">${t("seeAll")} →</a>` : ""}</div>`;

  /* ---------- pages ---------- */
  const pages = {
    home() {
      const deals = NH.PRODUCTS.filter((p) => p.old).sort((a, b) => (b.old - b.price) / b.old - (a.old - a.price) / a.old).slice(0, 8);
      const best = [...NH.PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
      const fresh = NH.PRODUCTS.slice(-8).reverse();
      return `
      <section class="campaign"><div class="wrap campaign-in">
        <strong>${t("campaign")}</strong><span>${t("campaignText")}</span>
        <a class="btn btn-light btn-sm" href="${link("/kategorie.html", { c: "deals" })}">${t("shopNow")}</a>
      </div></section>
      ${uspBar()}
      <section class="hero"><div class="wrap">
        <h1>${t("heroTitle")}</h1>
        <p>${t("heroSub", S.productCountLabel)}</p>
        <form class="search search-hero" action="/kategorie.html" role="search">
          <input name="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}">
          <button class="btn" type="submit">${icon("search")} ${t("searchBtn")}</button>
        </form>
      </div></section>
      <section class="wrap sec">
        ${sectionHead(t("categories"))}
        <div class="cats">${NH.CATEGORIES.map((c) => `
          <a class="cat" href="${link("/kategorie.html", { c: c.id })}" style="--h:${HUES[c.id]}">
            <span class="cat-ic">${icon(c.icon)}</span><b>${c[lang]}</b></a>`).join("")}
        </div>
      </section>
      <section class="wrap sec">${sectionHead(t("deals"), link("/kategorie.html", { c: "deals" }))}${grid(deals)}</section>
      <section class="wrap sec promo-row">
        <a class="promo p1" href="${link("/kategorie.html", { c: "audio" })}"><small>${cat("audio")[lang]}</small><b>${lang === "de" ? "Sound für unterwegs" : "Sound on the go"}</b><span class="btn btn-light btn-sm">${t("shopNow")}</span></a>
        <a class="promo p2" href="${link("/kategorie.html", { c: "smartwatch" })}"><small>${cat("smartwatch")[lang]}</small><b>${lang === "de" ? "Fit ins neue Jahr" : "Fit into the new year"}</b><span class="btn btn-light btn-sm">${t("shopNow")}</span></a>
      </section>
      <section class="wrap sec">${sectionHead(t("bestsellers"), link("/kategorie.html", {}))}${grid(best)}</section>
      <section class="wrap sec">${sectionHead(t("newIn"), link("/kategorie.html", {}))}${grid(fresh)}</section>
      <section class="wrap sec about"><h2>${t("aboutTitle")}</h2><p>${t("aboutText")}</p></section>`;
    },

    category() {
      const c = qs.get("c"), q = (qs.get("q") || "").trim().toLowerCase();
      let list = NH.PRODUCTS, title = t("bestsellers");
      if (q) { list = list.filter((p) => (p.de.name + " " + p.en.name + " " + p.brand).toLowerCase().includes(q)); title = `${t("searchFor")} „${esc(qs.get("q"))}“`; }
      else if (c === "deals") { list = list.filter((p) => p.old); title = t("deals"); }
      else if (cat(c)) { list = list.filter((p) => p.cat === c); title = cat(c)[lang]; }
      document.title = `${title.replace(/<[^>]+>/g, "")} | ${S.name}`;
      const sort = qs.get("sort") || "pop";
      list = [...list].sort(sort === "low" ? (a, b) => a.price - b.price : sort === "high" ? (a, b) => b.price - a.price : (a, b) => b.reviews - a.reviews);
      const sp = (v) => { const u = new URLSearchParams(location.search); u.set("sort", v); return "?" + u; };
      return `
      ${uspBar()}
      <div class="wrap sec">
        <nav class="crumbs"><a href="/">${t("home")}</a> / <span>${title}</span></nav>
        <div class="cat-head"><h1>${title} <small>${list.length} ${t("products")}</small></h1>
          <label class="sort">${t("sort")}:
            <select onchange="location.href=this.value">
              ${[["pop", "sortPop"], ["low", "sortLow"], ["high", "sortHigh"]].map(([v, k]) => `<option value="${sp(v)}" ${sort === v ? "selected" : ""}>${t(k)}</option>`).join("")}
            </select></label>
        </div>
        <div class="cat-layout">
          <aside class="side"><h4>${t("categories")}</h4><ul>
            ${NH.CATEGORIES.map((x) => `<li><a class="${x.id === c ? "on" : ""}" href="${link("/kategorie.html", { c: x.id })}">${icon(x.icon)} ${x[lang]} <small>${NH.PRODUCTS.filter((p) => p.cat === x.id).length}</small></a></li>`).join("")}
            <li><a class="hot ${c === "deals" ? "on" : ""}" href="${link("/kategorie.html", { c: "deals" })}">${icon("bolt")} ${t("campaign")}</a></li>
          </ul></aside>
          <div>${grid(list)}</div>
        </div>
      </div>`;
    },

    product() {
      const p = prod(qs.get("id"));
      if (!p) return `<div class="wrap sec"><p class="empty">${t("noResults")}</p></div>`;
      document.title = `${pName(p)} | ${S.name}`;
      const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
      const c = cat(p.cat);
      const rel = NH.PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).concat(NH.PRODUCTS.filter((x) => x.cat !== p.cat)).slice(0, 4);
      const ld = { "@context": "https://schema.org", "@type": "Product", name: pName(p), brand: p.brand, sku: p.id, description: p[lang].desc,
        aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
        offers: { "@type": "Offer", priceCurrency: "EUR", price: p.price, availability: "https://schema.org/InStock" } };
      return `
      <div class="wrap sec">
        <nav class="crumbs"><a href="/">${t("home")}</a> / <a href="${link("/kategorie.html", { c: c.id })}">${c[lang]}</a> / <span>${esc(pName(p))}</span></nav>
        <div class="pdp">
          <div class="pdp-img">${off ? `<span class="badge badge-lg">-${off}%</span>` : ""}${thumb(p, true)}</div>
          <div class="pdp-info">
            <small class="brand">${esc(p.brand)} · SKU ${p.id}</small>
            <h1>${esc(pName(p))}</h1>
            <div class="rating">${stars(p.rating)} <small>${p.rating} · ${p.reviews} ${t("reviews")}</small></div>
            <div class="pdp-price"><span class="price${off ? " sale" : ""}">${fmt(p.price)}</span>${off ? `<s>${fmt(p.old)}</s><span class="save">${t("save")} ${fmt(p.old - p.price)}</span>` : ""}</div>
            <small class="muted">${t("inclVat")}</small>
            <div class="stock ${p.stock < 25 ? "low" : ""}">● ${p.stock < 25 ? t("lowStock", p.stock) : t("inStock")}</div>
            <div class="buy-row">
              <div class="qty"><button data-q="-1" aria-label="-">−</button><input id="qty" type="number" min="1" value="1" aria-label="${t("qty")}"><button data-q="1" aria-label="+">+</button></div>
              <button class="btn btn-buy btn-lg" data-add="${p.id}" data-add-qty>${icon("cart")} ${t("addToCart")}</button>
            </div>
            <ul class="pdp-usps">
              <li>${icon("truck")} ${t("delivery")}</li><li>${icon("undo")} ${t("returns14")}</li><li>${icon("shield")} ${t("secure")}</li>
            </ul>
            <h3>${t("description")}</h3><p>${esc(p[lang].desc)}</p>
          </div>
        </div>
        <section class="sec">${sectionHead(t("related"))}${grid(rel)}</section>
      </div>
      <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;
    },

    cart() {
      const items = Cart.items().filter((x) => prod(x.id));
      if (!items.length) return `<div class="wrap sec cart-empty"><h1>${t("cart")}</h1><p>${t("emptyCart")}</p><a class="btn" href="/">${t("continueShopping")}</a></div>`;
      const sub = Cart.subtotal(), ship = sub >= S.freeShippingFrom ? 0 : S.shippingCost;
      const left = S.freeShippingFrom - sub;
      return `
      <div class="wrap sec">
        <h1>${t("cart")}</h1>
        <div class="cart-layout">
          <div class="cart-items">
            ${items.map((x) => { const p = prod(x.id); return `
              <div class="ci">
                <a class="ci-img" href="${link("/produkt.html", { id: p.id })}">${thumb(p)}</a>
                <div class="ci-info"><a href="${link("/produkt.html", { id: p.id })}">${esc(pName(p))}</a><small>${fmt(p.price)}</small>
                  <button class="link" data-remove="${p.id}">${t("remove")}</button></div>
                <div class="qty"><button data-cq="${p.id}" data-d="-1">−</button><input value="${x.qty}" readonly aria-label="${t("qty")}"><button data-cq="${p.id}" data-d="1">+</button></div>
                <b class="ci-sum">${fmt(p.price * x.qty)}</b>
              </div>`; }).join("")}
          </div>
          <aside class="summary">
            <div class="ship-meter"><div style="width:${Math.min(100, (sub / S.freeShippingFrom) * 100)}%"></div></div>
            <p class="ship-note">${left > 0 ? t("freeShipLeft", fmt(left)) : t("freeShipReached")}</p>
            <dl><dt>${t("subtotal")}</dt><dd>${fmt(sub)}</dd><dt>${t("shipping")}</dt><dd>${ship ? fmt(ship) : t("free")}</dd>
            <dt class="tot">${t("total")}</dt><dd class="tot">${fmt(sub + ship)}</dd></dl>
            <small class="muted">${t("rights")}</small>
            <button class="btn btn-buy btn-lg" data-checkout>${t("checkout")}</button>
            <p class="muted small" data-checkout-note hidden>${t("checkoutNote")}</p>
            <div class="pay">${["PayPal", "Visa", "Mastercard", "Klarna"].map((x) => `<span>${x}</span>`).join("")}</div>
          </aside>
        </div>
      </div>`;
    },

    legal() {
      const p = qs.get("p") || "impressum";
      const content = (NH.LEGAL && NH.LEGAL[p] && (NH.LEGAL[p][lang] || NH.LEGAL[p].de)) || "";
      document.title = `${t(p)} | ${S.name}`;
      const keys = ["impressum", "agb", "widerruf", "datenschutz", "versand", "kontakt", "faq"];
      return `
      <div class="wrap sec">
        <nav class="crumbs"><a href="/">${t("home")}</a> / <span>${t(p)}</span></nav>
        <div class="cat-layout">
          <aside class="side"><h4>${t("info")}</h4><ul>${keys.map((k) => `<li><a class="${k === p ? "on" : ""}" href="${link("/rechtliches.html", { p: k })}">${t(k)}</a></li>`).join("")}</ul></aside>
          <article class="legal"><h1>${t(p)}</h1>${content}</article>
        </div>
      </div>`;
    }
  };

  /* ---------- boot ---------- */
  function boot() {
    const page = document.body.dataset.page;
    $("#app-header").innerHTML = header();
    $("#app-main").innerHTML = pages[page] ? pages[page]() : "";
    $("#app-footer").innerHTML = footer();
    renderCartBadge();

    // re-run inline JSON-LD (innerHTML doesn't execute scripts, but crawlers read rendered DOM – keep as-is)

    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        const qty = add.hasAttribute("data-add-qty") ? Math.max(1, parseInt($("#qty").value, 10) || 1) : 1;
        Cart.add(add.dataset.add, qty);
        const old = add.innerHTML; add.innerHTML = t("added"); add.classList.add("ok");
        setTimeout(() => { add.innerHTML = old; add.classList.remove("ok"); }, 1200);
        toast(`${pName(prod(add.dataset.add))} – ${t("added")}`);
        return;
      }
      const q = e.target.closest("[data-q]");
      if (q) { const i = $("#qty"); i.value = Math.max(1, (parseInt(i.value, 10) || 1) + +q.dataset.q); return; }
      const cq = e.target.closest("[data-cq]");
      if (cq) { const it = Cart.items().find((x) => x.id === cq.dataset.cq); Cart.setQty(cq.dataset.cq, it.qty + +cq.dataset.d); $("#app-main").innerHTML = pages.cart(); return; }
      const rm = e.target.closest("[data-remove]");
      if (rm) { Cart.remove(rm.dataset.remove); $("#app-main").innerHTML = pages.cart(); return; }
      if (e.target.closest("[data-checkout]")) { $("[data-checkout-note]").hidden = false; return; }
      if (e.target.closest("[data-burger]")) { $("[data-catnav]").classList.toggle("open"); return; }
      if (e.target.closest("[data-cookie-ok]")) { store.set("nh_cookie", 1); $("[data-cookie]").hidden = true; }
    });

    document.addEventListener("submit", (e) => {
      if (e.target.matches("[data-newsletter]")) { e.preventDefault(); e.target.outerHTML = `<p class="nl-ok">${t("newsletterThanks")}</p>`; }
    });

    // keep ?lang across internal links
    if (qs.get("lang")) document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const u = new URL(a.href); if (!u.searchParams.has("lang")) { u.searchParams.set("lang", lang); a.href = u.pathname + u.search; }
    });

    if (!store.get("nh_cookie", 0)) $("[data-cookie]").hidden = false;
  }

  NH.Cart = Cart;
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
