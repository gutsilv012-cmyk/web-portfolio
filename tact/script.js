(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function bindDemoForm(form) {
    if (!form) return;
    const status = form.parentElement.querySelector(".form-status") || document.querySelector(".form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.hidden = false;
        status.textContent =
          "This is a portfolio demo, so you were not added to a waitlist. On a live site, we would email you when a seat opened.";
      }
      form.reset();
    });
  }

  document.querySelectorAll(".hero-form, .wait-form").forEach(bindDemoForm);
})();
