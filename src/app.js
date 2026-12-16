import setTextTranslations from "./features/language.js";
import renderProjects from "./features/projects.js";
import {
  getFullEmail,
  setDevName,
  setRolesLoop,
  setDevDescriptionText,
  setSkills,
  insertAllSocialIcons,
  insertAllTechIcons,
} from "./features/dev-info.js";
import setupCatFeatures from "./features/cat.js";
import setupToast from "./features/toast.js";
import language from "./data/language.js";

// DOM elements
const languageSelect = document.querySelector(".js-language-select");
const copyButton = document.querySelector(".js-copy-button");
const navigation = document.querySelector("nav");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeToggleIcon = themeToggle.querySelector("img");

// App state
let selectedLanguage = "en";

// Theme state
const savedTheme = localStorage.getItem("theme");
let currentTheme = savedTheme === "light" ? "light" : "dark";

document.documentElement.dataset.theme = currentTheme;

// Event handlers
function updateThemeToggle() {
  const targetTheme = currentTheme === "dark" ? "light" : "dark";
  const label = language.themeToggle[targetTheme][selectedLanguage];

  themeToggleIcon.src = `images/${targetTheme === "light" ? "sun" : "moon"}.svg`;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

function setupThemeToggle() {
  themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));
  updateThemeToggle();

  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = currentTheme;
    themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));
    localStorage.setItem("theme", currentTheme);
    updateThemeToggle();
  });
}

function setupLanguageSelect() {
  languageSelect.addEventListener("change", () => {
    selectedLanguage = languageSelect.value;
    setTextTranslations(selectedLanguage);
    updateThemeToggle();
    setDevData(selectedLanguage);
  });
}

function setupSectionNavigation() {
  const updateNavigationOffset = () => {
    const navigationHeight = navigation.getBoundingClientRect().height;
    document.documentElement.style.setProperty(
      "--nav-height",
      `${navigationHeight}px`,
    );
  };

  updateNavigationOffset();
  new ResizeObserver(updateNavigationOffset).observe(navigation);
}

function setDevData(language = "en") {
  setDevName();
  setRolesLoop(language);
  setDevDescriptionText(language);
  setSkills(language);
  renderProjects(language);
}

function setupEmailCopy(showToast) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getFullEmail());
      showToast(language.contact.copySuccess[selectedLanguage], "success");
    } catch {
      showToast(language.contact.copyError[selectedLanguage], "error");
    }
  });
}

function setupEventListeners(showToast) {
  setupThemeToggle();
  setupCatFeatures(showToast);
  setupLanguageSelect();
  setupEmailCopy(showToast);
  setupSectionNavigation();
}

// Initialization
function initializeApp() {
  const showToast = setupToast();
  setTextTranslations();
  setDevData(selectedLanguage);
  setupEventListeners(showToast);
  insertAllSocialIcons();
  insertAllTechIcons();
}

document.addEventListener("DOMContentLoaded", initializeApp);
