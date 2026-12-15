import language from "../data/language.js";

export default function setupCatFeatures(showToast) {
  const languageSelect = document.querySelector(".js-language-select");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const catPaw = document.querySelector(".cat-paw-decor");
  const catClickSound = document.querySelector(".js-cat-click-sound");
  const catPrankToggle = document.querySelector(".js-cat-prank-toggle");
  const catSoundToggle = document.querySelector(".js-cat-sound-toggle");
  const catSoundVolume = document.querySelector(".js-cat-sound-volume");
  const catSoundVolumeValue = document.querySelector(
    ".js-cat-sound-volume-value",
  );
  const catAudioStatus = document.querySelector(".js-cat-audio-status");
  const reducedMotionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  let catPrankEnabled = localStorage.getItem("cat-prank-enabled") !== "false";
  let catSoundEnabled = localStorage.getItem("cat-sound-enabled") !== "false";
  const storedCatSoundVolume = localStorage.getItem("cat-sound-volume");
  const parsedCatSoundVolume =
    storedCatSoundVolume === null ? 0.6 : Number(storedCatSoundVolume);
  let catSoundLevel = Number.isFinite(parsedCatSoundVolume)
    ? Math.min(1, Math.max(0, parsedCatSoundVolume))
    : 0.6;
  let pawDelayTimeout;
  let pawPressTimeout;
  let pawIsPressingTheme = false;

  function positionCatPawAtThemeToggle() {
    const toggleRect = themeToggle.getBoundingClientRect();
    const pawRect = catPaw.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const startX = Math.max(viewportWidth, toggleRect.right) + 32;
    const pawContactX = pawRect.width * 0.1;
    const pawContactY = pawRect.height / 2;
    const hitX = toggleRect.left + toggleRect.width / 2 - pawContactX;
    const hitY = toggleRect.top + toggleRect.height / 2 - pawContactY;

    catPaw.style.top = `${hitY}px`;
    catPaw.style.setProperty("--paw-start-x", `${startX}px`);
    catPaw.style.setProperty("--paw-hit-x", `${hitX}px`);
  }

  function updateCatPawPosition() {
    if (catPaw.classList.contains("is-flicking")) {
      positionCatPawAtThemeToggle();
    }
  }

  function playCatClickSound() {
    if (!catSoundEnabled) return;

    catClickSound.currentTime = 0;
    catClickSound.volume = catSoundLevel;
    catClickSound.play()
      .then(() => {
        catAudioStatus.textContent = "";
      })
      .catch((error) => {
        catAudioStatus.textContent =
          language.catPreferences.soundBlocked[languageSelect.value];
        console.warn("Unable to play the cat paw sound:", error);
      });
  }

  function cancelCatPawFlick() {
    window.clearTimeout(pawDelayTimeout);
    window.clearTimeout(pawPressTimeout);
    catPaw.classList.remove("is-flicking");
  }

  function showCatThemeToast() {
    const phrases = language.catPreferences.themeChange[languageSelect.value];
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];

    showToast(phrase);
  }

  function clickThemeWithCat() {
    if (
      document.documentElement.dataset.theme !== "light" ||
      !catPrankEnabled
    ) {
      return;
    }

    playCatClickSound();
    pawIsPressingTheme = true;
    themeToggle.click();
    pawIsPressingTheme = false;
    showCatThemeToast();
  }

  function scheduleCatPawFlick() {
    cancelCatPawFlick();
    pawDelayTimeout = window.setTimeout(() => {
      if (
        document.documentElement.dataset.theme !== "light" ||
        !catPrankEnabled
      ) {
        return;
      }

      if (reducedMotionPreference.matches) {
        clickThemeWithCat();
        return;
      }

      positionCatPawAtThemeToggle();
      catPaw.classList.add("is-flicking");

      pawPressTimeout = window.setTimeout(clickThemeWithCat, 780);
    }, 2500);
  }

  function setupCatPreferences() {
    catPrankToggle.checked = catPrankEnabled;
    catSoundToggle.checked = catSoundEnabled;
    catSoundVolume.value = String(catSoundLevel);
    catSoundVolumeValue.value = `${Math.round(catSoundLevel * 100)}%`;
    catClickSound.volume = catSoundLevel;

    catPrankToggle.addEventListener("change", () => {
      catPrankEnabled = catPrankToggle.checked;
      localStorage.setItem("cat-prank-enabled", String(catPrankEnabled));

      if (
        catPrankEnabled &&
        document.documentElement.dataset.theme === "light"
      ) {
        scheduleCatPawFlick();
      } else {
        cancelCatPawFlick();
      }
    });

    catSoundToggle.addEventListener("change", () => {
      catSoundEnabled = catSoundToggle.checked;
      localStorage.setItem("cat-sound-enabled", String(catSoundEnabled));
      catAudioStatus.textContent = "";

      if (!catSoundEnabled) {
        catClickSound.pause();
        catClickSound.currentTime = 0;
      }
    });

    catSoundVolume.addEventListener("input", () => {
      catSoundLevel = Number(catSoundVolume.value);
      catClickSound.volume = catSoundLevel;
      catSoundVolumeValue.value = `${Math.round(catSoundLevel * 100)}%`;
      localStorage.setItem("cat-sound-volume", String(catSoundLevel));
    });
  }

  function setupThemeToggleListener() {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.dataset.theme;

      if (currentTheme === "light") {
        if (catPrankEnabled) scheduleCatPawFlick();
        return;
      }

      if (!pawIsPressingTheme) {
        cancelCatPawFlick();
      }
    });

    catPaw.addEventListener("animationend", () => {
      catPaw.classList.remove("is-flicking");
    });

    window.addEventListener("resize", updateCatPawPosition);
    window.addEventListener("scroll", updateCatPawPosition);

    reducedMotionPreference.addEventListener("change", (event) => {
      if (event.matches) catPaw.classList.remove("is-flicking");
    });

    if (
      document.documentElement.dataset.theme === "light" &&
      catPrankEnabled
    ) {
      scheduleCatPawFlick();
    }
  }

  setupCatPreferences();
  setupThemeToggleListener();
}
