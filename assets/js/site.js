(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const toggle = document.querySelector("[data-nav-toggle]");
  const navigation = document.getElementById("primary-nav");

  if (toggle && navigation) {
    const setNavigationOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      navigation.classList.toggle("is-open", open);
      const indicator = toggle.querySelector("[aria-hidden='true']");
      if (indicator) indicator.textContent = open ? "−" : "＋";
    };

    const closeNavigation = () => setNavigationOpen(false);

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setNavigationOpen(!isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        closeNavigation();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        closeNavigation();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 761px)").matches) closeNavigation();
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
