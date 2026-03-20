const tabs = document.querySelectorAll(".tab");
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuBackdrop = document.querySelector(".mobile-menu-backdrop");
const revealSections = document.querySelectorAll(".reveal");
const revealItems = document.querySelectorAll(".reveal-item");

revealItems.forEach((item, index) => {
  item.style.setProperty("--reveal-order", String(index % 8));
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
  });
});

const syncStickyHeader = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("is-sticky", window.scrollY > 18);
};

syncStickyHeader();
window.addEventListener("scroll", syncStickyHeader, { passive: true });

if (menuToggle && header && mobileMenu) {
  const setMenuState = (isOpen) => {
    header.classList.toggle("menu-open", isOpen);
    mobileMenu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-visible", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    setMenuState(!header.classList.contains("menu-open"));
  });

  mobileMenuBackdrop?.addEventListener("click", () => {
    setMenuState(false);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealSections.forEach((section) => {
  revealObserver.observe(section);
});
