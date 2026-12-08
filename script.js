document.addEventListener("DOMContentLoaded", () => {
  // MENÚ DE NAVEGACIÓN
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ANIMACIONES AL HACER SCROLL
  const elements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    elements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    elements.forEach((element) => {
      element.classList.add("visible");
    });
  }

    // BARRA DE PROGRESO
    const progressBar = document.getElementById("scrollProgress");

    function updateProgress() {
        if (!progressBar) return;

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    updateProgress();

    // ILUMINACIÓN QUE SIGUE EL MOUSE
    const cursorGlow = document.getElementById("cursorGlow");

    if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        window.addEventListener("pointermove", (event) => {
            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;
        });

    }

});


/* =====================================
   CATÁLOGO INTERACTIVO CYBERNEX
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const projectGrid = document.getElementById("projectGrid");

    if (!projectGrid) return;

    const searchInput = document.getElementById("projectSearch");
    const sortSelect = document.getElementById("projectSort");
    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCount = document.getElementById("projectCount");
    const emptyMessage = document.getElementById("catalogEmpty");

    let activeCategory = "all";

    const cards = Array.from(
        projectGrid.querySelectorAll(".catalog-card")
    );

    function updateCatalog() {

        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        cards.forEach((card) => {

            const title = card.dataset.title || "";
            const category = card.dataset.category || "";
            const text = card.textContent.toLowerCase();

            const matchesSearch =
                title.includes(searchTerm) ||
                text.includes(searchTerm);

            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;

            const visible = matchesSearch && matchesCategory;

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

        });

        const sortMode = sortSelect.value;

        const sortedCards = [...cards].sort((a, b) => {

            if (sortMode === "alphabetical") {
                return (a.dataset.title || "").localeCompare(
                    b.dataset.title || "",
                    "es"
                );
            }

            return Number(b.dataset.featured || 0) -
                   Number(a.dataset.featured || 0);
        });

        sortedCards.forEach((card) => {
            projectGrid.appendChild(card);
        });

        projectCount.textContent =
            visibleCount === 1
                ? "1 proyecto"
                : `${visibleCount} proyectos`;

        emptyMessage.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", updateCatalog);

    sortSelect.addEventListener("change", updateCatalog);

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterButtons.forEach((item) => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.filter;

            updateCatalog();
        });

    });

    updateCatalog();

});

