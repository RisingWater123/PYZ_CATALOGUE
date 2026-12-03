(() => {
  const records = (window.prototypeProducts || []).map((item) => ({ ...item }));
  const loginScreen = document.getElementById("login-screen");
  if (!loginScreen) return;
  const shell = document.getElementById("admin-shell");
  const productsPage = document.getElementById("products");
  const editorPage = document.getElementById("product-editor");
  const identityPage = document.getElementById("site-identity");
  const featuredPage = document.getElementById("featured-products");
  const list = document.getElementById("admin-products");
  const featuredList = document.getElementById("featured-admin-list");
  const confirmDialog = document.getElementById("confirm-modal");
  const search = document.getElementById("admin-search");
  const toast = document.getElementById("admin-toast");
  let pendingVisibilityId = null;
  let toastTimer = 0;
  let logoPreviewUrl = null;
  let logoChanged = false;
  let featuredIds = readFeaturedIds();

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  function notify(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const visible = records.filter((item) => `${item.title} ${item.category}`.toLocaleLowerCase().includes(query));
    list.innerHTML = visible.map((item) => `
      <tr>
        <td><div class="table-product"><span class="table-thumb" aria-hidden="true">▧</span><span class="table-title"><strong title="${esc(item.title)}">${esc(item.title)}</strong><small>Mock entry · ${esc(item.id)}</small></span></div></td>
        <td>${esc(item.category)}</td>
        <td><span class="status-pill ${item.visibility === "Unpublished" ? "unpublished" : ""}">${esc(item.visibility)}</span></td>
        <td><div class="row-actions"><button type="button" data-edit="${esc(item.id)}">Edit</button><button class="publish-action" type="button" data-toggle="${esc(item.id)}">${item.visibility === "Published" ? "Unpublish" : "Publish"}</button></div></td>
      </tr>`).join("");
    document.getElementById("admin-empty").hidden = visible.length > 0;
    document.querySelector(".product-table-wrap").hidden = visible.length === 0;
    list.querySelectorAll("[data-edit]").forEach((button) => button.addEventListener("click", () => openForm(button.dataset.edit)));
    list.querySelectorAll("[data-toggle]").forEach((button) => button.addEventListener("click", () => confirmVisibility(button.dataset.toggle)));
  }

  function readFeaturedIds() {
    try {
      const saved = JSON.parse(localStorage.getItem("pyzPrototypeFeaturedIds") || "null");
      if (Array.isArray(saved)) return [...new Set(saved.filter((id) => records.some((item) => item.id === id)))];
    } catch { /* Use the sample default when browser storage is unavailable. */ }
    return records.filter((item) => item.visibility === "Published").map((item) => item.id);
  }

  function persistFeaturedIds() {
    try {
      localStorage.setItem("pyzPrototypeFeaturedIds", JSON.stringify(featuredIds));
      notify("Homepage slider saved in this browser prototype only.");
    } catch {
      notify("Slider preview changed locally, but this browser did not allow prototype storage.");
    }
  }

  function renderFeaturedAdmin() {
    const selectedOrder = [...new Set(featuredIds.filter((id) => records.some((item) => item.id === id)))];
    const unselected = records.filter((item) => !selectedOrder.includes(item.id));
    const ordered = [...selectedOrder.map((id) => records.find((item) => item.id === id)), ...unselected];
    const hasPublished = records.some((item) => item.visibility === "Published");
    document.getElementById("featured-admin-empty").hidden = hasPublished;
    featuredList.hidden = !hasPublished;
    featuredList.innerHTML = ordered.map((item) => {
      const selectedIndex = selectedOrder.indexOf(item.id);
      const selected = selectedIndex >= 0;
      const published = item.visibility === "Published";
      return `<article class="featured-admin-row ${selected ? "is-featured" : ""}">
        <label class="featured-admin-choice"><input type="checkbox" data-feature-toggle="${esc(item.id)}" ${selected ? "checked" : ""} ${published || selected ? "" : "disabled"}><span class="featured-admin-thumb" aria-hidden="true">▧</span><span class="featured-admin-name"><strong>${esc(item.title)}</strong><small>${esc(item.category)} · ${published ? "Published" : selected ? "Unpublished · hidden from public slider" : "Unpublished"}</small></span></label>
        <div class="featured-admin-order">${selected ? `<span class="featured-order-number">${selectedIndex + 1}</span><button type="button" data-feature-move="${esc(item.id)}" data-direction="up" aria-label="Move ${esc(item.title)} up" ${selectedIndex === 0 ? "disabled" : ""}>↑</button><button type="button" data-feature-move="${esc(item.id)}" data-direction="down" aria-label="Move ${esc(item.title)} down" ${selectedIndex === selectedOrder.length - 1 ? "disabled" : ""}>↓</button>` : `<span class="not-featured-label">Not featured</span>`}</div>
      </article>`;
    }).join("");
  }

  function openForm(id = "") {
    const item = records.find((entry) => entry.id === id);
    document.getElementById("admin-form-title").textContent = item ? "Edit product" : "Add product";
    document.getElementById("admin-breadcrumb").innerHTML = `Admin <span>/</span> Products <span>/</span> ${item ? "Edit" : "Add"}`;
    document.getElementById("edit-product-id").value = item?.id || "";
    document.getElementById("product-title").value = item?.title || "";
    document.getElementById("product-category").value = item?.category || "";
    document.getElementById("product-description").value = item?.description || "";
    document.getElementById("product-visibility").value = item?.visibility || "Unpublished";
    document.getElementById("product-form-error").hidden = true;
    identityPage.hidden = true;
    featuredPage.hidden = true;
    setActiveNav("products");
    productsPage.hidden = true;
    editorPage.hidden = false;
    editorPage.focus();
    document.getElementById("product-title").focus();
  }

  function closeEditor() {
    editorPage.hidden = true;
    identityPage.hidden = true;
    featuredPage.hidden = true;
    productsPage.hidden = false;
    setActiveNav("products");
    document.getElementById("admin-breadcrumb").innerHTML = "Admin <span>/</span> Products";
    productsPage.focus();
  }

  function setActiveNav(name) {
    document.querySelectorAll("[data-admin-nav]").forEach((link) => link.classList.toggle("active", link.dataset.adminNav === name));
  }

  function readIdentity() {
    try { return JSON.parse(localStorage.getItem("pyzPrototypeIdentity") || "null") || { name: "PYZ Enterprises", tagline: "Communications catalogue" }; }
    catch { return { name: "PYZ Enterprises", tagline: "Communications catalogue" }; }
  }

  function paintIdentity(name, tagline) {
    document.getElementById("identity-preview-name").textContent = name || "PYZ Enterprises";
    document.getElementById("identity-preview-tagline").textContent = tagline || "Communications catalogue";
    document.querySelectorAll("[data-brand-name]").forEach((node) => { node.textContent = name || "PYZ Enterprises"; });
  }

  function paintLogo(dataUrl) {
    document.querySelectorAll("[data-brand-logo]").forEach((image) => {
      image.hidden = !dataUrl;
      image.closest(".brand-logo").hidden = !dataUrl;
      if (dataUrl) image.src = dataUrl;
      else image.removeAttribute("src");
    });
    const preview = document.getElementById("identity-logo-preview");
    const emptyPreview = document.querySelector("#identity-preview-logo span");
    preview.hidden = !dataUrl;
    emptyPreview.hidden = !!dataUrl;
    if (dataUrl) preview.src = dataUrl;
    else preview.removeAttribute("src");
  }

  const initialIdentity = readIdentity();
  paintIdentity(initialIdentity.name, initialIdentity.tagline);
  paintLogo(initialIdentity.logoDataUrl);

  function showIdentity() {
    productsPage.hidden = true;
    editorPage.hidden = true;
    featuredPage.hidden = true;
    identityPage.hidden = false;
    document.getElementById("admin-breadcrumb").innerHTML = "Admin <span>/</span> Site identity";
    setActiveNav("identity");
    const identity = readIdentity();
    document.getElementById("identity-name").value = identity.name;
    document.getElementById("identity-tagline").value = identity.tagline;
    paintIdentity(identity.name, identity.tagline);
    paintLogo(identity.logoDataUrl);
    identityPage.focus();
  }

  function showFeatured() {
    productsPage.hidden = true;
    editorPage.hidden = true;
    identityPage.hidden = true;
    featuredPage.hidden = false;
    document.getElementById("admin-breadcrumb").innerHTML = "Admin <span>/</span> Homepage <span>/</span> Featured products";
    setActiveNav("featured");
    renderFeaturedAdmin();
    featuredPage.focus();
  }

  function confirmVisibility(id) {
    const item = records.find((entry) => entry.id === id);
    if (!item) return;
    pendingVisibilityId = id;
    const next = item.visibility === "Published" ? "Unpublished" : "Published";
    document.getElementById("confirm-title").textContent = next === "Published" ? "Publish this listing?" : "Unpublish this listing?";
    document.getElementById("confirm-copy").textContent = next === "Published"
      ? "This demo change makes the sample listing visible in the public prototype."
      : "This demo change removes the sample listing from public prototype results.";
    document.getElementById("confirm-visibility").textContent = next === "Published" ? "Publish demo listing" : "Unpublish demo listing";
    confirmDialog.showModal();
  }

  document.getElementById("demo-login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) {
      document.getElementById("login-error").hidden = false;
      return;
    }
    document.getElementById("login-error").hidden = true;
    productsPage.hidden = false;
    editorPage.hidden = true;
    identityPage.hidden = true;
    featuredPage.hidden = true;
    setActiveNav("products");
    loginScreen.hidden = true;
    document.querySelector(".login-aside").hidden = true;
    document.querySelector(".admin-login-wrap").hidden = true;
    shell.hidden = false;
    render();
    document.getElementById("products").focus();
  });

  document.getElementById("add-product").addEventListener("click", () => openForm());
  document.getElementById("empty-add-product").addEventListener("click", () => openForm());
  document.querySelectorAll("[data-admin-nav]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("admin-sidebar").classList.remove("open");
    document.getElementById("admin-menu-toggle").setAttribute("aria-expanded", "false");
    if (link.dataset.adminNav === "identity") showIdentity();
    else if (link.dataset.adminNav === "featured") showFeatured();
    else closeEditor();
  }));
  document.getElementById("identity-back").addEventListener("click", closeEditor);
  document.getElementById("identity-cancel").addEventListener("click", showIdentity);
  featuredList.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-feature-toggle]");
    if (!checkbox) return;
    const id = checkbox.dataset.featureToggle;
    if (checkbox.checked && !featuredIds.includes(id)) featuredIds.push(id);
    else if (!checkbox.checked) featuredIds = featuredIds.filter((featuredId) => featuredId !== id);
    persistFeaturedIds();
    renderFeaturedAdmin();
  });
  featuredList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-feature-move]");
    if (!button) return;
    const from = featuredIds.indexOf(button.dataset.featureMove);
    const to = button.dataset.direction === "up" ? from - 1 : from + 1;
    if (from < 0 || to < 0 || to >= featuredIds.length) return;
    [featuredIds[from], featuredIds[to]] = [featuredIds[to], featuredIds[from]];
    persistFeaturedIds();
    renderFeaturedAdmin();
  });
  document.getElementById("identity-name").addEventListener("input", (event) => paintIdentity(event.currentTarget.value, document.getElementById("identity-tagline").value));
  document.getElementById("identity-tagline").addEventListener("input", (event) => paintIdentity(document.getElementById("identity-name").value, event.currentTarget.value));
  document.getElementById("identity-logo").addEventListener("change", (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      logoPreviewUrl = "";
      logoChanged = true;
      paintLogo("");
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => { logoPreviewUrl = String(reader.result || ""); logoChanged = true; paintLogo(logoPreviewUrl); });
    reader.readAsDataURL(file);
  });
  document.getElementById("identity-remove-logo").addEventListener("click", () => {
    logoPreviewUrl = "";
    logoChanged = true;
    document.getElementById("identity-logo").value = "";
    paintLogo("");
  });
  document.getElementById("identity-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const identity = {
      name: document.getElementById("identity-name").value.trim(),
      tagline: document.getElementById("identity-tagline").value.trim(),
      logoDataUrl: logoChanged ? (logoPreviewUrl || "") : (readIdentity().logoDataUrl || "")
    };
    try {
      localStorage.setItem("pyzPrototypeIdentity", JSON.stringify(identity));
      paintIdentity(identity.name, identity.tagline);
      notify("Site identity saved in this browser prototype only.");
    } catch {
      notify("Preview updated locally. This browser did not allow prototype storage.");
    }
  });
  document.getElementById("admin-product-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      document.getElementById("product-form-error").hidden = false;
      return;
    }
    const id = document.getElementById("edit-product-id").value;
    const data = {
      title: document.getElementById("product-title").value.trim(),
      category: document.getElementById("product-category").value.trim(),
      description: document.getElementById("product-description").value.trim(),
      visibility: document.getElementById("product-visibility").value
    };
    if (id) {
      const item = records.find((entry) => entry.id === id);
      Object.assign(item, data);
      notify("Demo entry updated locally. No production data was changed.");
    } else {
      records.unshift({ id: `local-${Date.now()}`, ...data });
      notify("Demo entry added locally as unpublished. No production data was changed.");
    }
    closeEditor();
    render();
    renderFeaturedAdmin();
  });
  document.getElementById("confirm-visibility").addEventListener("click", () => {
    const item = records.find((entry) => entry.id === pendingVisibilityId);
    if (!item) return;
    item.visibility = item.visibility === "Published" ? "Unpublished" : "Published";
    confirmDialog.close();
    render();
    renderFeaturedAdmin();
    notify(`Visibility changed locally to ${item.visibility}.`);
  });
  search.addEventListener("input", render);
  document.getElementById("cancel-editor").addEventListener("click", closeEditor);
  document.getElementById("cancel-editor-top").addEventListener("click", closeEditor);
  document.getElementById("sign-out").addEventListener("click", () => {
    shell.hidden = true;
    document.getElementById("demo-login-form").reset();
    document.querySelector(".admin-login-wrap").hidden = false;
    loginScreen.hidden = false;
    document.querySelector(".login-aside").hidden = false;
    document.getElementById("login-email").focus();
  });
  document.getElementById("admin-menu-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const sidebar = document.getElementById("admin-sidebar");
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    sidebar.classList.toggle("open", !expanded);
  });
  document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  }));
  document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !shell.hidden) { event.preventDefault(); search.focus(); }
  });
})();
