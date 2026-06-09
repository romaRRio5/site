/**
 * Исследователь гор и вулканов — Mountains & Volcanoes Explorer
 * Vanilla JavaScript
 */

(function () {
  "use strict";

  console.log("Скрипт «Исследователь гор и вулканов» успешно загружен.");

  const THEME_STORAGE_KEY = "site-theme";

  /* Переключение светлой / тёмной темы */
  function applyTheme(theme) {
    const root = document.documentElement;
    const isDark = theme === "dark";

    if (isDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (e) {
      console.warn("Не удалось сохранить тему в localStorage.");
    }

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
      );
      toggle.setAttribute("aria-pressed", isDark ? "true" : "false");

      const label = toggle.querySelector(".theme-toggle-text");
      if (label) {
        label.textContent = isDark ? "Светлая" : "Тёмная";
      }
    }
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function initTheme() {
    let stored = "light";
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch (e) {}

    applyTheme(stored);

    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      console.log(
        "Тема переключена:",
        next === "dark" ? "тёмная" : "светлая"
      );
    });

    console.log("Переключатель темы инициализирован. Текущая тема:", stored);
  }

  /* Текущий год в подвале */
  function setCurrentYear() {
    const yearElements = document.querySelectorAll(".current-year");
    const year = new Date().getFullYear();
    yearElements.forEach(function (el) {
      el.textContent = year;
    });
    console.log("Год в подвале обновлён:", year);
  }

  /* Мобильное меню */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Галерея */
  function initGallery() {
    const galleryGrid = document.getElementById("gallery-grid");
    if (!galleryGrid) return;

    const cards = Array.from(galleryGrid.querySelectorAll(".gallery-card"));
    const totalImagesEl = document.getElementById("total-images");
    const totalLikesEl = document.getElementById("total-likes");
    const emptyMsg = document.getElementById("gallery-empty");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const viewBtns = document.querySelectorAll(".view-btn");

    let currentFilter = "all";
    let currentView = "grid";

    function updateImageCount() {
      const visible = cards.filter(function (card) {
        return !card.classList.contains("hidden-card");
      });
      if (totalImagesEl) {
        totalImagesEl.textContent = visible.length;
      }
    }

    function updateTotalLikes() {
      let total = 0;
      cards.forEach(function (card) {
        const btn = card.querySelector(".like-btn");
        if (btn && btn.classList.contains("liked")) {
          total += 1;
        }
      });
      if (totalLikesEl) {
        totalLikesEl.textContent = total;
      }
    }

    function applyFilter(filter) {
      currentFilter = filter;
      let visibleCount = 0;

      cards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;

        if (show) {
          card.classList.remove("hidden-card");
          card.classList.add("fade-in");
          visibleCount += 1;
        } else {
          card.classList.add("hidden-card");
          card.classList.remove("fade-in");
        }
      });

      if (emptyMsg) {
        emptyMsg.classList.toggle("hidden", visibleCount > 0);
      }

      updateImageCount();
      console.log("Фильтр применён:", filter, "— видимо карточек:", visibleCount);
    }

    function applyView(view) {
      currentView = view;
      if (view === "list") {
        galleryGrid.classList.add("list-view");
      } else {
        galleryGrid.classList.remove("list-view");
      }
      console.log("Вид галереи:", view === "list" ? "список" : "сетка");
    }

    function setActiveButton(buttons, activeBtn) {
      buttons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      activeBtn.classList.add("active");
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        setActiveButton(filterBtns, btn);
        applyFilter(filter);
      });
    });

    viewBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const view = btn.getAttribute("data-view");
        setActiveButton(viewBtns, btn);
        applyView(view);
      });
    });

    cards.forEach(function (card) {
      const likeBtn = card.querySelector(".like-btn");
      const likeCount = card.querySelector(".like-count");
      const title = card.querySelector("h3");
      const titleText = title ? title.textContent : "изображение";

      if (!likeBtn) return;

      likeBtn.addEventListener("click", function () {
        const isLiked = likeBtn.classList.toggle("liked");
        likeBtn.setAttribute("aria-pressed", isLiked ? "true" : "false");

        const icon = likeBtn.querySelector(".like-icon");
        if (icon) {
          icon.textContent = isLiked ? "♥" : "♡";
        }

        if (likeCount) {
          likeCount.textContent = isLiked ? "1" : "0";
        }

        updateTotalLikes();
        console.log(
          isLiked ? "Лайк добавлен:" : "Лайк убран:",
          titleText
        );
      });
    });

    applyFilter("all");
    applyView("grid");
    updateTotalLikes();

    if (totalImagesEl) {
      totalImagesEl.textContent = cards.length;
    }

    console.log("Галерея инициализирована. Всего изображений:", cards.length);
  }

  /* Форма обратной связи */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const feedback = document.getElementById("form-feedback");

    const messages = {
      success: "Спасибо! Ваше сообщение успешно отправлено. Мы ответим в ближайшее время.",
      error: "Пожалуйста, заполните все обязательные поля и подтвердите согласие.",
      email: "Введите корректный адрес электронной почты.",
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const subject = form.querySelector("#subject");
      const message = form.querySelector("#message");
      const consent = form.querySelector("#consent");

      function showFeedback(text, type) {
        if (feedback) {
          feedback.textContent = text;
          feedback.className = "form-feedback " + type;
        }
      }

      if (!form.checkValidity()) {
        showFeedback(messages.error, "error");
        form.reportValidity();
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        showFeedback(messages.email, "error");
        email.focus();
        return;
      }

      if (
        !name.value.trim() ||
        !subject.value.trim() ||
        !message.value.trim() ||
        !consent.checked
      ) {
        showFeedback(messages.error, "error");
        return;
      }

      showFeedback(messages.success, "success");
      console.log("Форма отправлена:", {
        имя: name.value,
        email: email.value,
        тема: subject.value,
      });

      form.reset();
    });

    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        if (feedback && feedback.classList.contains("error")) {
          feedback.textContent = "";
          feedback.className = "form-feedback";
        }
      });
    });

    console.log("Форма обратной связи инициализирована.");
  }

  /* Инициализация */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    setCurrentYear();
    initMobileNav();
    initGallery();
    initContactForm();
    console.log("Все модули сайта успешно инициализированы.");
  });
})();
