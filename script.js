document.addEventListener("DOMContentLoaded", () => {

  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
      menu.classList.toggle("flex");
      menu.classList.toggle("flex-col");
      menu.classList.toggle("absolute");
      menu.classList.toggle("top-16");
      menu.classList.toggle("right-5");
      menu.classList.toggle("bg-black/80");
      menu.classList.toggle("p-5");
      menu.classList.toggle("rounded-xl");
    });
  }

  
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const inputs = form.querySelectorAll("input, textarea");
      let valid = true;

      inputs.forEach(input => {
        if (input.value.trim() === "") {
          input.classList.add("ring-2", "ring-red-400");
          valid = false;
        } else {
          input.classList.remove("ring-2", "ring-red-400");
        }
      });

      if (!valid) {
        alert("Isi semua field dulu!");
        return;
      }

      form.innerHTML = `
        <div class="text-center fade-in">
          <h2 class="text-2xl font-bold text-blue-300">✅ Pesan Terkirim!</h2>
          <p class="mt-2 text-blue-100">Terima kasih sudah menghubungi saya 🙌</p>
        </div>
      `;
    });
  }
  const elements = document.querySelectorAll("section, .card");

  elements.forEach((el, i) => {
    el.style.opacity = "0";
    setTimeout(() => {
      el.classList.add("fade-in");
    }, i * 200);b  
  });

  const links = document.querySelectorAll("a[href^='#']");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

});