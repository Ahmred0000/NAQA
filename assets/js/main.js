document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle) menuToggle.textContent = "☰";

  menuToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("open");

    if (navLinks.classList.contains("active")) {
      menuToggle.textContent = "✖";
      document.body.style.overflow = "hidden";
    } else {
      menuToggle.textContent = "☰";
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("click", function (e) {
    const isClickInside =
      navLinks.contains(e.target) || menuToggle.contains(e.target);
    if (!isClickInside && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("open");
      menuToggle.textContent = "☰";
      document.body.style.overflow = "";
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 920) {
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");
        menuToggle.textContent = "☰";
        document.body.style.overflow = "";
      }
    }
  });
});
window.addEventListener("load", () => {
  document.querySelector(".hero-content").classList.add("visible");
});

document.addEventListener("scroll", () => {
  const aboutSection = document.querySelector(".about-us-text");
  const sectionPos = aboutSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;
  if (sectionPos < screenPos) {
    aboutSection.classList.add("visible");
  }

  document.addEventListener("scroll", () => {
    document.querySelectorAll(".fade-up").forEach((el) => {
      const pos = el.getBoundingClientRect().top;
      const screenPos = window.innerHeight / 1.2;
      if (pos < screenPos) {
        el.classList.add("visible");
      }
    });
  });
});
