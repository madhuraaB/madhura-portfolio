const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

// Automatically update the footer year.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Reveal elements as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Reading progress and back-to-top button.
const progressBar = document.getElementById("scroll-progress-bar");
const backToTop = document.getElementById("back-to-top");

const updateScrollUI = () => {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) {
    backToTop.classList.toggle("visible", window.scrollY > 450);
  }
};

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Accessible project detail modal.
const projectModal = document.getElementById("project-modal");
const modalClose = document.querySelector(".modal-close");
const projectCards = document.querySelectorAll(".project-card");

const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalSummary = document.getElementById("modal-summary");
const modalDetails = document.getElementById("modal-details");
const modalTech = document.getElementById("modal-tech");
const modalActions = document.getElementById("modal-actions");

const openProjectModal = (card) => {
  if (!projectModal) return;

  modalTitle.textContent = card.dataset.title || "Project";
  modalCategory.textContent = card.dataset.category || "PROJECT DETAILS";
  modalSummary.textContent = card.dataset.summary || "";
  modalDetails.textContent = card.dataset.details || "";

  modalTech.replaceChildren();
  (card.dataset.tech || "")
    .split("|")
    .filter(Boolean)
    .forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      modalTech.appendChild(tag);
    });

  modalActions.replaceChildren();

  const links = [
    {
      url: card.dataset.github,
      label: "GitHub repository",
      icon: "fa-brands fa-github"
    },
    {
      url: card.dataset.demo,
      label: "Live demo",
      icon: "fa-solid fa-arrow-up-right-from-square"
    }
  ];

  links.forEach((link) => {
    if (!link.url) return;

    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    const icon = document.createElement("i");
    icon.className = link.icon;
    icon.setAttribute("aria-hidden", "true");

    anchor.append(icon, document.createTextNode(` ${link.label}`));
    modalActions.appendChild(anchor);
  });

  if (modalActions.childElementCount === 0) {
    const note = document.createElement("p");
    note.className = "modal-no-links";
    note.textContent = "Project links are not currently available.";
    modalActions.appendChild(note);
  }

  projectModal.showModal();
  document.body.classList.add("modal-open");
  if (modalClose) modalClose.focus();
};

projectCards.forEach((card) => {
  card.addEventListener("click", () => openProjectModal(card));

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(card);
    }
  });
});

const closeProjectModal = () => {
  if (projectModal?.open) projectModal.close();
};

if (modalClose) modalClose.addEventListener("click", closeProjectModal);

if (projectModal) {
  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  projectModal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal?.open) {
    closeProjectModal();
  }
});
