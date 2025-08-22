document.addEventListener("DOMContentLoaded", function () {
  // --- 1. PRELOADER ---
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    preloader.classList.add("hidden");
  });

  // --- 2. ANIMASI SAAT SCROLL ---
  const fadeElements = document.querySelectorAll(".fade-in-element");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.2,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach((el) => {
    observer.observe(el);
  });

  // --- 3. NAVBAR AKTIF SAAT SCROLL ---
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  const navObserverOptions = {
    threshold: 0.5,
  };

  const navObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href").substring(1) === entry.target.id) {
            link.classList.add("active");
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach((section) => {
    navObserver.observe(section);
  });
});
