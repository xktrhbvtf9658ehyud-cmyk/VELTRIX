document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const toTop = document.getElementById("toTop");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "✕" : "☰";
    });
    siteNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }));
  }

  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      const category = button.dataset.filter;
      document.querySelectorAll(".project-card").forEach(card => {
        card.hidden = category !== "all" && card.dataset.category !== category;
      });
    });
  });

  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (typeof window.CONTACT_EMAIL === "undefined" ||
        window.CONTACT_EMAIL === "YOUR_EMAIL@example.com" ||
        !window.CONTACT_EMAIL.includes("@")) {
      if (status) status.textContent = "أضف بريد الاستقبال في js/config.js أولاً.";
      alert("أضف بريد الاستقبال الخاص بك في js/config.js أولاً.");
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent("طلب جديد من موقع VELTRIX");
    const body = encodeURIComponent(
      `الاسم: ${data.get("name")}\n` +
      `بريد صاحب الطلب: ${data.get("email")}\n` +
      `نوع المشروع: ${data.get("topic")}\n\n` +
      `التفاصيل:\n${data.get("message")}`
    );
    const mailto = `mailto:${window.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    if (status) status.textContent = "سيتم فتح تطبيق البريد. راجع الرسالة واضغط إرسال بنفسك.";
    window.location.href = mailto;
  });

  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.style.display = window.scrollY > 400 ? "block" : "none";
    });
    toTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
  }
});
