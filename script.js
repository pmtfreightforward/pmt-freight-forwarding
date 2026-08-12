document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if (new URLSearchParams(window.location.search).get("submitted") === "1") {
    const form = document.querySelector(".quote-form");
    if (form) {
      const message = document.createElement("div");
      message.className = "success-message";
      message.textContent = "Thank you! Your quote request has been submitted. PMT will review your inquiry.";
      message.style.cssText = "grid-column:1/-1;background:#eef8ee;border:1px solid #b9d9b9;color:#285b2b;padding:12px 14px;border-radius:4px;font-size:14px;font-weight:700;margin-bottom:4px;";
      form.prepend(message);
    }
  }
});
