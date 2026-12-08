document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = `<footer class="footer"><div class="container footer-grid"><a class="brand brand-light" href="index.html"><span class="brand-mark">N</span><span>NANSOLIX<span class="brand-dot">.</span></span></a><p>Teknologi, inovasi, dan solusi digital.</p><div class="footer-links"><a href="about.html">About</a><a href="services.html">Services</a><a href="contact.html">Contact</a></div><small>© ${new Date().getFullYear()} NANSOLIX. All rights reserved.</small></div></footer>`;
  document.querySelectorAll(".reveal").forEach(el => {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
      }), {threshold: 0.12});
      observer.observe(el);
    } else el.classList.add("visible");
  });
  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Pesan website NANSOLIX — " + data.get("topic"));
    const body = encodeURIComponent(`Nama: ${data.get("name")}\nEmail: ${data.get("email")}\nTopik: ${data.get("topic")}\n\n${data.get("message")}`);
    const status = document.getElementById("formStatus");
    status.textContent = "Membuka aplikasi email. Alamat penerima resmi perlu dikonfigurasi sebelum publikasi.";
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
});
