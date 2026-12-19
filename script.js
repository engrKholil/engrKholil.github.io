
/* =========================================
   Md. Ibrahim Kholil - Portfolio JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ---------------------------------------
  // Mobile navigation
  // ---------------------------------------

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.textContent = "☰";
      });
    });

    document.addEventListener("click", event => {
      const clickedInsideNav = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideNav && !clickedToggle) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
      }
    });
  }

  // ---------------------------------------
  // Dynamic footer year
  // ---------------------------------------

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ---------------------------------------
  // Project filtering
  // ---------------------------------------

  const filterButtons = document.querySelectorAll(".filter");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      filterButtons.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      const selectedFilter = button.dataset.filter;

      projectCards.forEach(card => {

        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          selectedFilter === category;

        card.hidden = !shouldShow;

      });

    });

    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("active"))
    );
  });

  // ---------------------------------------
  // Project detail modal
  // ---------------------------------------

  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetail = document.getElementById("modalDetail");

  const detailButtons = document.querySelectorAll(".details-button");

  let previousFocus = null;

  function openModal(button) {

    if (!modal || !modalTitle || !modalDetail) return;

    previousFocus = button;

    modalTitle.textContent = button.dataset.title || "Project details";
    modalDetail.textContent = button.dataset.detail || "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const closeButton = modal.querySelector(".modal-close");

    if (closeButton) {
      closeButton.focus();
    }
  }

  function closeModal() {

    if (!modal || !modal.classList.contains("open")) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocus) {
      previousFocus.focus();
      previousFocus = null;
    }
  }

  detailButtons.forEach(button => {

    button.addEventListener("click", () => {
      openModal(button);
    });

  });

  if (modal) {

    modal.querySelectorAll("[data-close]").forEach(element => {
      element.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", event => {

      if (!modal.classList.contains("open")) return;

      if (event.key === "Escape") {
        closeModal();
        return;
      }

      // Keep keyboard focus inside the modal.
      if (event.key === "Tab") {

        const focusable = modal.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();

        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }

    });
  }

  // ---------------------------------------
  // Contact form
  // ---------------------------------------

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = contactForm.elements.namedItem("name").value.trim();
      const email = contactForm.elements.namedItem("email").value.trim();
      const message = contactForm.elements.namedItem("message").value.trim();

      if (!name || !email || !message) return;

      const subject = encodeURIComponent(
        "Portfolio enquiry from " + name
      );

      const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
      );

      if (formStatus) {
        formStatus.textContent =
          "Opening your default email application...";
      }

      window.location.href =
        "mailto:engikholil@gmail.com?subject=" +
        subject +
        "&body=" +
        body;

    });
  }

  // ---------------------------------------
  // Scroll reveal animation
  // ---------------------------------------

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {

    try {

      const revealTargets = document.querySelectorAll(
        ".section-heading, .about-text, .fact-card, " +
        ".membership-card, .timeline-item, .research-card, " +
        ".thesis-panel, .publication-card, .project-card, " +
        ".skill-group, .education-card, .contact-info, .contact-form"
      );

      const observer = new IntersectionObserver(
        (entries, currentObserver) => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add("is-visible");

              currentObserver.unobserve(entry.target);

            }

          });

        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px"
        }
      );

      revealTargets.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.transitionDelay =
          `${(index % 4) * 60}ms`;

        observer.observe(element);

      });

    } catch (error) {

      document.querySelectorAll(".reveal").forEach(element => {
        element.classList.remove("reveal");
      });

    }

  }

});
