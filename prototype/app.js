(() => {
  const products = window.prototypeProducts || [];
  const results = document.getElementById("catalogue-results");
  if (!results) return;
  const search = document.getElementById("product-search");
  const categoryButtons = [...document.querySelectorAll("[data-category]")];
  const empty = document.getElementById("catalogue-empty");
  const inquiry = document.getElementById("inquiry-modal");
  const detail = document.getElementById("product-modal");
  const openInquiryButtons = document.querySelectorAll("[data-open-inquiry]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");
  const featuredSlider = document.getElementById("featured-slider");
  const featuredSlide = document.getElementById("featured-slide");
  const featuredDots = document.getElementById("featured-dots");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeProduct = null;
  let activeCategory = "all";
  let featuredIndex = 0;
  let autoAdvance = !reducedMotion.matches;
  let pointerPaused = false;
  let focusPaused = false;
  try {
    const identity = JSON.parse(localStorage.getItem("pyzPrototypeIdentity") || "null");
    if (identity) {
      document.querySelectorAll("[data-brand-name]").forEach((node) => { node.textContent = identity.name || "PYZ Enterprises"; });
      document.querySelectorAll("[data-brand-tagline]").forEach((node) => { node.textContent = identity.tagline || "Communications catalogue"; });
      document.querySelectorAll("[data-brand-logo]").forEach((image) => {
        if (identity.logoDataUrl) { image.src = identity.logoDataUrl; image.hidden = false; image.closest(".brand-logo").hidden = false; }
      });
    }
  } catch { /* Local-file storage may be unavailable; keep the default prototype labels. */ }
  const art = {
    "Two-way radios": `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M43 24 58 15M39 31h29v54H32V38l7-7Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 45h20M41 53h18M42 61h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="51" cy="74" r="4" stroke="currentColor" stroke-width="2.5"/></svg>`,
    "Solar products": `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="m20 37 60-9-8 41-60 9 8-41Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="m39 34-8 41M59 31l-8 41M18 51l59-9M15 65l59-9M48 79v8M35 87h26" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    "Safety equipment": `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 15 77 26v20c0 20-11 32-27 40C34 78 23 66 23 46V26l27-11Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="m38 49 8 8 17-19" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function getFeaturedProducts() {
    let ids;
    try {
      const saved = JSON.parse(localStorage.getItem("pyzPrototypeFeaturedIds") || "null");
      ids = Array.isArray(saved) ? saved : null;
    } catch { ids = null; }
    if (!ids) ids = products.filter((item) => item.visibility === "Published").map((item) => item.id);
    return ids.map((id) => products.find((item) => item.id === id))
      .filter((item) => item && item.visibility === "Published");
  }

  function syncFeaturedSlide() {
    featuredSlide.setAttribute("aria-live", autoAdvance ? "off" : "polite");
  }

  function renderFeatured() {
    const featured = getFeaturedProducts();
    if (!featured.length) {
      featuredSlider.classList.add("is-empty");
      featuredSlide.innerHTML = `<div class="featured-empty"><span class="featured-overline">HOMEPAGE SLIDER</span><h2>No featured products yet</h2><p>Published catalogue products selected by the administrator will appear here.</p></div>`;
      featuredDots.replaceChildren();
      syncFeaturedSlide();
      return;
    }
    featuredSlider.classList.remove("is-empty");
    featuredIndex %= featured.length;
    const item = featured[featuredIndex];
    featuredSlide.innerHTML = `
      <div class="featured-art"><span class="demo-stamp">ILLUSTRATION · DEMO</span>${art[item.category] || art["Two-way radios"]}<span class="featured-art-label">${escapeHTML(item.category)}</span></div>
      <div class="featured-copy" role="group" aria-roledescription="slide" aria-label="${featuredIndex + 1} of ${featured.length}"><span class="featured-overline">FEATURED PRODUCT · ${String(featuredIndex + 1).padStart(2, "0")} / ${String(featured.length).padStart(2, "0")}</span><p class="product-category">${escapeHTML(item.category)}</p><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.description)}</p><div class="featured-actions"><button class="button button-secondary" type="button" data-featured-detail="${escapeHTML(item.id)}">View listing</button><button class="button button-primary" type="button" data-featured-inquiry="${escapeHTML(item.id)}">Request for quotation</button></div></div>`;
    featuredDots.innerHTML = featured.map((product, index) => `<button class="featured-dot ${index === featuredIndex ? "active" : ""}" type="button" data-featured-index="${index}" aria-label="Show featured product ${index + 1}: ${escapeHTML(product.title)}" aria-pressed="${index === featuredIndex}"></button>`).join("");
    syncFeaturedSlide();
    featuredSlide.querySelector("[data-featured-detail]").addEventListener("click", (event) => showDetail(event.currentTarget.dataset.featuredDetail));
    featuredSlide.querySelector("[data-featured-inquiry]").addEventListener("click", (event) => {
      activeProduct = products.find((product) => product.id === event.currentTarget.dataset.featuredInquiry);
      inquiry.showModal();
    });
  }

  function render() {
    const term = search.value.trim().toLocaleLowerCase();
    const visible = products.filter((item) => item.visibility === "Published")
      .filter((item) => activeCategory === "all" || item.category === activeCategory)
      .filter((item) => `${item.title} ${item.category} ${item.description}`.toLocaleLowerCase().includes(term));
    const count = document.getElementById("catalogue-count");
    count.textContent = `${visible.length} sample ${visible.length === 1 ? "listing" : "listings"}`;
    categoryButtons.forEach((button) => {
      const selected = button.dataset.category === activeCategory;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    const allCount = categoryButtons.find((button) => button.dataset.category === "all")?.querySelector("span");
    if (allCount) allCount.textContent = String(products.filter((item) => item.visibility === "Published").length).padStart(2, "0");
    results.innerHTML = visible.map((item) => `
      <article class="product-card">
        <div class="product-visual"><span class="demo-stamp">ILLUSTRATION · DEMO</span>${art[item.category] || art["Two-way radios"]}</div>
        <div class="product-copy">
          <p class="product-category">${escapeHTML(item.category)}</p>
          <h3>${escapeHTML(item.title)}</h3>
          <p class="product-description">${escapeHTML(item.description)}</p>
          <div class="product-actions"><button type="button" data-detail="${escapeHTML(item.id)}">View details <span aria-hidden="true">↗</span></button><button class="ask-action" type="button" data-ask="${escapeHTML(item.id)}">Ask about this item</button></div>
        </div>
      </article>`).join("");
    empty.hidden = visible.length > 0;
    results.hidden = visible.length === 0;
    results.querySelectorAll("[data-detail]").forEach((button) => button.addEventListener("click", () => showDetail(button.dataset.detail)));
    results.querySelectorAll("[data-ask]").forEach((button) => button.addEventListener("click", () => {
      activeProduct = products.find((item) => item.id === button.dataset.ask);
      inquiry.showModal();
    }));
  }

  function showDetail(id) {
    activeProduct = products.find((item) => item.id === id);
    if (!activeProduct) return;
    document.getElementById("product-modal-body").innerHTML = `
      <div class="detail-placeholder">OPTIONAL PRODUCT IMAGE · DEMO</div>
      <p class="detail-category">${escapeHTML(activeProduct.category)}</p>
      <h2 id="product-modal-title">${escapeHTML(activeProduct.title)}</h2>
      <p class="detail-description">${escapeHTML(activeProduct.description)}</p>
      <p class="prototype-inline-note">No price or specifications are shown. This is a sample record.</p>
      <button class="button button-primary" type="button" data-modal-inquiry>Ask about this item</button>`;
    document.querySelector("[data-modal-inquiry]").addEventListener("click", () => { detail.close(); inquiry.showModal(); });
    detail.showModal();
  }

  function closeOpenDialog() {
    document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  }

  search.addEventListener("input", render);
  featuredSlider.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-featured-index]");
    const count = getFeaturedProducts().length;
    if (!count) return;
    if (!dot) return;
    featuredIndex = Number(dot.dataset.featuredIndex);
    renderFeatured();
    const current = getFeaturedProducts()[featuredIndex];
    document.getElementById("featured-announcement").textContent = current
      ? `Showing featured product ${featuredIndex + 1} of ${count}: ${current.title}.`
      : "No featured products are available.";
    if (dot) featuredDots.querySelector(`[data-featured-index="${featuredIndex}"]`)?.focus();
  });
  featuredSlider.addEventListener("pointerenter", () => { pointerPaused = true; });
  featuredSlider.addEventListener("pointerleave", () => { pointerPaused = false; });
  featuredSlider.addEventListener("focusin", () => { focusPaused = true; });
  featuredSlider.addEventListener("focusout", (event) => {
    if (!featuredSlider.contains(event.relatedTarget)) focusPaused = false;
  });
  reducedMotion.addEventListener?.("change", (event) => {
    autoAdvance = !event.matches;
    syncFeaturedSlide();
  });
  window.setInterval(() => {
    if (!autoAdvance || pointerPaused || focusPaused || document.visibilityState !== "visible") return;
    const count = getFeaturedProducts().length;
    if (count < 2) return;
    featuredIndex = (featuredIndex + 1) % count;
    renderFeatured();
  }, 6000);
  categoryButtons.forEach((button) => button.addEventListener("click", () => { activeCategory = button.dataset.category; render(); }));
  document.getElementById("clear-filters").addEventListener("click", () => { search.value = ""; activeCategory = "all"; render(); search.focus(); });
  openInquiryButtons.forEach((button) => button.addEventListener("click", () => inquiry.showModal()));
  closeButtons.forEach((button) => button.addEventListener("click", closeOpenDialog));
  document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));

  const form = document.getElementById("demo-inquiry-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      document.getElementById("inquiry-error").hidden = false;
      return;
    }
    document.getElementById("inquiry-error").hidden = true;
    form.hidden = true;
    document.querySelector(".modal-intro").hidden = true;
    document.getElementById("inquiry-success").hidden = false;
  });
  inquiry.addEventListener("close", () => {
    form.reset(); form.hidden = false;
    document.querySelector(".modal-intro").hidden = false;
    document.getElementById("inquiry-success").hidden = true;
    document.getElementById("inquiry-error").hidden = true;
  });

  const mobileToggle = document.querySelector(".public-header .mobile-nav-toggle");
  const nav = document.getElementById("public-nav");
  mobileToggle.addEventListener("click", () => {
    const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
    mobileToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { nav.classList.remove("open"); mobileToggle.setAttribute("aria-expanded", "false"); }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) { event.preventDefault(); search.focus(); }
  });
  render();
  renderFeatured();
})();
