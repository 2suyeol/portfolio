(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
    updateActiveNav();
  }

  function updateActiveNav() {
    const sections = ["hero", "about", "projects", "contact"];
    const scrollPos = window.scrollY + header.offsetHeight + 80;

    let current = "hero";
    sections.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === "#" + current) {
        link.classList.add("nav__link--active");
      } else {
        link.classList.remove("nav__link--active");
      }
    });
  }

  function closeNav() {
    nav.classList.remove("nav--open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
    document.body.classList.remove("nav-open");
  }

  function openNav() {
    nav.classList.add("nav--open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "메뉴 닫기");
    document.body.classList.add("nav-open");
  }

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeNav();
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + "Error");
    if (input) input.classList.add("form-input--error");
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors() {
    ["name", "email", "message"].forEach(function (fieldId) {
      const input = document.getElementById(fieldId);
      const errorEl = document.getElementById(fieldId + "Error");
      if (input) input.classList.remove("form-input--error");
      if (errorEl) errorEl.textContent = "";
    });
    formSuccess.hidden = true;
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    let valid = true;

    if (!name) {
      showError("name", "이름을 입력해 주세요.");
      valid = false;
    }

    if (!email) {
      showError("email", "이메일을 입력해 주세요.");
      valid = false;
    } else if (!validateEmail(email)) {
      showError("email", "올바른 이메일 형식이 아닙니다.");
      valid = false;
    }

    if (!message) {
      showError("message", "메시지를 입력해 주세요.");
      valid = false;
    } else if (message.length < 10) {
      showError("message", "메시지는 10자 이상 입력해 주세요.");
      valid = false;
    }

    if (!valid) return;

    contactForm.reset();
    formSuccess.hidden = false;
  });

  document.querySelectorAll(".form-input").forEach(function (input) {
    input.addEventListener("input", function () {
      const fieldId = input.id;
      const errorEl = document.getElementById(fieldId + "Error");
      input.classList.remove("form-input--error");
      if (errorEl) errorEl.textContent = "";
    });
  });
})();
