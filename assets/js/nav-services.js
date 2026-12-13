(function initNavServicesMega() {
  const group = document.querySelector(".nav-services-group");
  if (!group) return;

  const megaToggle = document.getElementById("navServicesMegaToggle");
  const catToggles = group.querySelectorAll(".nav-mega-cat-toggle");
  const mq = window.matchMedia("(max-width: 1040px)");

  function isMobile() {
    return mq.matches;
  }

  function setMegaOpen(open) {
    group.classList.toggle("mega-open", open);
    if (megaToggle) megaToggle.setAttribute("aria-expanded", String(open));
  }

  function setCategoryOpen(btn, open) {
    const panelId = btn.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    btn.setAttribute("aria-expanded", String(open));
    if (panel) panel.hidden = !open;
  }

  function syncCategoriesForViewport() {
    catToggles.forEach((btn) => {
      if (isMobile()) setCategoryOpen(btn, btn.getAttribute("aria-expanded") === "true");
      else setCategoryOpen(btn, true);
    });
    if (!isMobile()) setMegaOpen(false);
  }

  if (megaToggle) {
    megaToggle.addEventListener("click", () => {
      setMegaOpen(!group.classList.contains("mega-open"));
    });
  }

  catToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isMobile()) return;
      const open = btn.getAttribute("aria-expanded") !== "true";
      setCategoryOpen(btn, open);
    });
  });

  mq.addEventListener("change", syncCategoriesForViewport);
  syncCategoriesForViewport();

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && group.classList.contains("mega-open")) {
      setMegaOpen(false);
      megaToggle?.focus();
    }
  });

  const navMenu = document.getElementById("nav-menu");
  if (navMenu) {
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMegaOpen(false));
    });
  }
})();