(function () {
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("siteNav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a link is clicked (mobile)
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Contact form validation
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const msgEl = document.getElementById("message");

  const nameErr = document.getElementById("nameError");
  const emailErr = document.getElementById("emailError");
  const msgErr = document.getElementById("messageError");
  const statusEl = document.getElementById("formStatus");

  function setError(el, msg) {
    el.textContent = msg;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let ok = true;
    if (statusEl) statusEl.textContent = "";

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const message = msgEl.value.trim();

    setError(nameErr, "");
    setError(emailErr, "");
    setError(msgErr, "");

    if (name.length < 3) {
      setError(nameErr, "Please enter your full name (at least 3 characters).");
      ok = false;
    }
    if (!isValidEmail(email)) {
      setError(emailErr, "Please enter a valid email address (e.g., name@example.com).");
      ok = false;
    }
    if (message.length < 10) {
      setError(msgErr, "Message should be at least 10 characters.");
      ok = false;
    }

    if (!ok) return;

    if (statusEl) statusEl.textContent = "Thank you! Your message passed validation (demo only).";
    form.reset();
  });
})();
