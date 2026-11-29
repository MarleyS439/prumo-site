(function () {
  "use strict";

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  const heroImg = document.getElementById("hero-phone-img");
  const showcaseImg = document.getElementById("showcase-phone-img");
  const showcaseCaption = document.getElementById("showcase-caption");
  const myPhoneImg = document.getElementById("my-phone-img");
  const myLiveText = document.getElementById("my-live-text");

  const i18nDict = window.PRUMO_I18N || {};

  const PALETTE_ALIASES = {
    sky: ["azul", "blue"],
    azul: ["azul", "blue"],
    lavender: ["roxo", "purple", "lavender"],
    roxo: ["roxo", "purple", "lavender"],
    emerald: ["verde", "green", "emerald"],
    verde: ["verde", "green", "emerald"],
    amarelo: ["amarelo", "yellow"],
    laranja: ["laranja", "orange"],
    rosa: ["rosa", "pink"],
    vermelho: ["vermelho", "red"]
  };

  const PALETTE_CANONICAL = {
    sky: "azul",
    azul: "azul",
    lavender: "roxo",
    roxo: "roxo",
    emerald: "verde",
    verde: "verde",
    amarelo: "amarelo",
    laranja: "laranja",
    rosa: "rosa",
    vermelho: "vermelho"
  };

  const PALETTE_LABEL_KEYS = {
    azul: "materialYou.cAzul",
    roxo: "materialYou.cRoxo",
    verde: "materialYou.cVerde",
    amarelo: "materialYou.cAmarelo",
    laranja: "materialYou.cLaranja",
    rosa: "materialYou.cRosa",
    vermelho: "materialYou.cVermelho"
  };

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang && i18nDict[qLang]) return qLang;
    } catch (_) {}
    const saved = localStorage.getItem("prumo-lang");
    if (saved && i18nDict[saved]) return saved;
    const navLang = (navigator.language || "pt-BR").toLowerCase();
    if (navLang.startsWith("es")) return "es";
    if (navLang.startsWith("en")) return "en";
    return "pt-BR";
  }

  let currentLang = resolveInitialLang();

  function lookupKey(obj, path) {
    if (!obj || !path) return undefined;
    return path.split(".").reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : undefined;
    }, obj);
  }

  function t(key) {
    const langPack = i18nDict[currentLang] || i18nDict["pt-BR"];
    return lookupKey(langPack, key) || lookupKey(i18nDict["pt-BR"], key);
  }

  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function getCurrentPalette() {
    const raw = root.getAttribute("data-palette") || "azul";
    return PALETTE_CANONICAL[raw] || "azul";
  }

  function updateThemeLabel() {
    const isLight = getCurrentTheme() === "light";
    if (themeLabel) {
      const translated = t(isLight ? "theme.light" : "theme.dark");
      themeLabel.textContent = translated || (isLight ? "Tema claro" : "Tema escuro");
    }
    document.querySelectorAll(".my-mode-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-mode") === (isLight ? "light" : "dark");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    updateLiveStyleBadge();
  }

  function updateLiveStyleBadge() {
    if (!myLiveText) return;
    const palette = getCurrentPalette();
    const isLight = getCurrentTheme() === "light";
    const prefix = t("materialYou.livePrefix") || "Estilo ativo:";
    const colorName = t(PALETTE_LABEL_KEYS[palette]) || palette;
    const modeName = t(isLight ? "materialYou.modeLight" : "materialYou.modeDark") || (isLight ? "Claro" : "Escuro");
    myLiveText.textContent = prefix + " " + colorName + " · " + modeName;
  }

  function extractScreenshotFilename(src) {
    return src
      .replace(/^screenshots\/(azul|blue|roxo|purple|lavender|verde|green|emerald|amarelo|yellow|laranja|orange|rosa|pink|vermelho|red)\/(light|dark)\//, "")
      .replace(/^screenshots\/(azul|blue|roxo|purple|lavender|verde|green|emerald|amarelo|yellow|laranja|orange|rosa|pink|vermelho|red)\//, "")
      .replace(/^screenshots\/(light|dark)\//, "")
      .replace(/^screenshots\//, "");
  }

  // Monta lista ordenada de fallback para cada combinação (cor + tema claro/escuro):
  // 1. screenshots/<cor>/<light|dark>/<arquivo>
  // 2. screenshots/<cor>/<arquivo> (se escuro) ou screenshots/<cor>/light/<arquivo> (se claro)
  // 3. screenshots/light/<arquivo> (se claro)
  // 4. screenshots/<arquivo> (padrão azul escuro)
  function buildScreenshotCandidates(baseSrc, theme, palette) {
    const file = extractScreenshotFilename(baseSrc);
    const candidates = [];
    const folders = PALETTE_ALIASES[palette] || [];

    folders.forEach(function (folder) {
      if (palette === "azul" && folder === "azul") {
        // Também tenta screenshots/azul/... caso exista pasta dedicada
        if (theme === "light") {
          candidates.push("screenshots/azul/light/" + file);
        } else {
          candidates.push("screenshots/azul/dark/" + file);
          candidates.push("screenshots/azul/" + file);
        }
        return;
      }

      if (theme === "light") {
        candidates.push("screenshots/" + folder + "/light/" + file);
      } else {
        candidates.push("screenshots/" + folder + "/dark/" + file);
        candidates.push("screenshots/" + folder + "/" + file);
      }
    });

    if (theme === "light") {
      candidates.push("screenshots/light/" + file);
    }
    candidates.push("screenshots/" + file);
    return candidates;
  }

  function setPhoneImage(imgEl, baseSrc) {
    if (!imgEl || !baseSrc) return;
    const cleanBase = "screenshots/" + extractScreenshotFilename(baseSrc);
    imgEl.dataset.baseSrc = cleanBase;

    const candidates = buildScreenshotCandidates(cleanBase, getCurrentTheme(), getCurrentPalette());
    let index = 0;

    function tryNext() {
      if (index >= candidates.length) {
        imgEl.onerror = null;
        return;
      }
      imgEl.src = candidates[index++];
    }

    imgEl.onerror = tryNext;
    tryNext();
  }

  function refreshAllScreenshots() {
    if (heroImg) {
      setPhoneImage(heroImg, heroImg.dataset.baseSrc || heroImg.getAttribute("src"));
    }
    if (showcaseImg) {
      setPhoneImage(showcaseImg, showcaseImg.dataset.baseSrc || showcaseImg.getAttribute("src"));
    }
    if (myPhoneImg) {
      setPhoneImage(myPhoneImg, myPhoneImg.dataset.baseSrc || myPhoneImg.getAttribute("src"));
    }
    document.querySelectorAll("[data-guide-src]").forEach(function (imgEl) {
      setPhoneImage(imgEl, imgEl.dataset.baseSrc || imgEl.getAttribute("data-guide-src"));
    });
  }

  // 1. Material 3 Theme Toggle (Escuro / Claro) + troca automática de screenshots
  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (sunIcon) sunIcon.classList.add("is-hidden");
      if (moonIcon) moonIcon.classList.remove("is-hidden");
    } else {
      root.removeAttribute("data-theme");
      if (sunIcon) sunIcon.classList.remove("is-hidden");
      if (moonIcon) moonIcon.classList.add("is-hidden");
    }
    updateThemeLabel();
    refreshAllScreenshots();
  }

  const savedTheme = localStorage.getItem("prumo-theme") || "dark";
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = getCurrentTheme() === "light" ? "dark" : "light";
      localStorage.setItem("prumo-theme", next);
      applyTheme(next);
    });
  }

  document.querySelectorAll(".my-mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = btn.getAttribute("data-mode") === "light" ? "light" : "dark";
      localStorage.setItem("prumo-theme", next);
      applyTheme(next);
    });
  });

  // 2. Material You Dynamic Palette Switcher (7 cores sincronizadas)
  const paletteDots = document.querySelectorAll(".palette-dot");
  const swatchBtns = document.querySelectorAll(".swatch-btn");

  function applyPalette(palette) {
    const canonical = PALETTE_CANONICAL[palette] || "azul";
    if (canonical === "azul") {
      root.removeAttribute("data-palette");
    } else {
      root.setAttribute("data-palette", canonical);
    }

    paletteDots.forEach(function (btn) {
      const dotCanon = PALETTE_CANONICAL[btn.getAttribute("data-palette")] || "azul";
      btn.classList.toggle("active", dotCanon === canonical);
    });

    swatchBtns.forEach(function (btn) {
      const swCanon = PALETTE_CANONICAL[btn.getAttribute("data-palette")] || "azul";
      const isActive = swCanon === canonical;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    updateLiveStyleBadge();
  }

  const savedPalette = localStorage.getItem("prumo-palette") || "azul";
  applyPalette(savedPalette);
  refreshAllScreenshots();

  function handlePalettePick(rawPalette) {
    const canonical = PALETTE_CANONICAL[rawPalette] || "azul";
    localStorage.setItem("prumo-palette", canonical);
    applyPalette(canonical);
    refreshAllScreenshots();
  }

  paletteDots.forEach(function (btn) {
    btn.addEventListener("click", function () {
      handlePalettePick(btn.getAttribute("data-palette"));
    });
  });

  swatchBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      handlePalettePick(btn.getAttribute("data-palette"));
    });
  });

  // 3. Language Switcher (PT-BR / EN / ES)
  const langBtns = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    if (!i18nDict[lang]) return;
    currentLang = lang;
    root.setAttribute("lang", lang);

    if (document.body.dataset.page === "home") {
      const pageTitle = t("pageTitle");
      if (pageTitle) document.title = pageTitle;
    } else if (document.body.dataset.page === "guide") {
      const guideTitle = t("guide.pageTitle");
      if (guideTitle) document.title = guideTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n"));
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    langBtns.forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    const activeScreenBtn = document.querySelector(".screen-btn.active");
    if (activeScreenBtn && showcaseCaption) {
      const capKey = activeScreenBtn.getAttribute("data-caption-key");
      const capText = capKey ? t(capKey) : activeScreenBtn.getAttribute("data-caption");
      if (capText) {
        showcaseCaption.textContent = capText;
        if (showcaseImg) showcaseImg.alt = capText;
      }
    }

    updateThemeLabel();
  }

  if (Object.keys(i18nDict).length > 0) {
    applyLanguage(currentLang);
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.getAttribute("data-lang");
      if (!lang || !i18nDict[lang]) return;
      localStorage.setItem("prumo-lang", lang);
      applyLanguage(lang);
    });
  });

  // 4. Hero Phone Quick Tabs
  const heroTabs = document.querySelectorAll(".quick-tab");
  heroTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const src = tab.getAttribute("data-src");
      const alt = tab.getAttribute("data-alt");
      if (!heroImg || !src) return;

      heroTabs.forEach(function (tBtn) {
        tBtn.classList.remove("active");
      });
      tab.classList.add("active");

      heroImg.style.opacity = "0.4";
      setTimeout(function () {
        setPhoneImage(heroImg, src);
        if (alt) heroImg.alt = alt;
        heroImg.style.opacity = "1";
      }, 110);
    });
  });

  // 5. Material You Playground Screen Switcher
  const myScreenTabs = document.querySelectorAll(".my-screen-tab");
  myScreenTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const src = tab.getAttribute("data-src");
      if (!myPhoneImg || !src) return;

      myScreenTabs.forEach(function (tBtn) {
        tBtn.classList.remove("active");
      });
      tab.classList.add("active");

      myPhoneImg.style.opacity = "0.4";
      setTimeout(function () {
        setPhoneImage(myPhoneImg, src);
        myPhoneImg.style.opacity = "1";
      }, 110);
    });
  });

  // 6. Showcase Interactive Screen Selector
  const screenBtns = document.querySelectorAll(".screen-btn");

  screenBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const src = btn.getAttribute("data-src");
      const capKey = btn.getAttribute("data-caption-key");
      const caption = (capKey && t(capKey)) || btn.getAttribute("data-caption");
      if (!showcaseImg || !src) return;

      screenBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      showcaseImg.style.opacity = "0.4";
      setTimeout(function () {
        setPhoneImage(showcaseImg, src);
        if (caption) {
          showcaseImg.alt = caption;
          if (showcaseCaption) showcaseCaption.textContent = caption;
        }
        showcaseImg.style.opacity = "1";
      }, 110);
    });
  });
})();
