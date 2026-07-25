document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-item");

  // 1. SCROLLSPY INDICATOR LOGIC
  window.addEventListener("scroll", () => {
    let currentActive = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      // Mengesan lokasi skrol pengguna
      if (window.pageYOffset >= sectionTop - 120) {
        currentActive = section.getAttribute("id");
      }
    });

    // Menukar garis aktif (yellow line) pada tab menu
    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${currentActive}`) {
        item.classList.add("active");
      }
    });
  });

  // 2. SMOOTH SCROLL APABILA TAB DIKLIK
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = item.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = 60;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});