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
import language from "./data/language.js";

// DOM elements
const languageSelect = document.querySelector(".js-language-select");
const copyButton = document.querySelector(".js-copy-button");
const themeToggle = document.querySelector("[data-theme-toggle]");

// App state
let selectedLanguage = "en";

// Theme state
const savedTheme = localStorage.getItem("theme");
let currentTheme = savedTheme === "light" ? "light" : "dark";

document.documentElement.dataset.theme = currentTheme;

// Event handlers
function setupThemeToggle() {
  themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));

  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = currentTheme;
    themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));
    localStorage.setItem("theme", currentTheme);
  });
}

function setupLanguageSelect() {
  languageSelect.addEventListener("change", () => {
    selectedLanguage = languageSelect.value;
    setTextTranslations(selectedLanguage);
    setDevData(selectedLanguage);
  });
}

function setDevData(language = "en") {
  setDevName();
  setRolesLoop(language);
  setDevDescriptionText(language);
  setSkills(language);
  renderProjects(language);
}

function setupEmailCopy() {
  const copyStatus = document.querySelector(".js-copy-status");

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getFullEmail());
      copyStatus.textContent = language.contact.copySuccess[selectedLanguage];
      copyStatus.dataset.status = "success";
    } catch {
      copyStatus.textContent = language.contact.copyError[selectedLanguage];
      copyStatus.dataset.status = "error";
    }

    window.clearTimeout(copyStatus.timeoutId);
    copyStatus.timeoutId = window.setTimeout(() => {
      copyStatus.textContent = "";
      copyStatus.dataset.status = "";
    }, 3000);
  });
}

function setupEventListeners() {
  setupThemeToggle();
  setupCatFeatures();
  setupLanguageSelect();
  setupEmailCopy();
}

// Initialization
function initializeApp() {
  setTextTranslations();
  setDevData(selectedLanguage);
  setupEventListeners();
  insertAllSocialIcons();
  insertAllTechIcons();
}

document.addEventListener("DOMContentLoaded", initializeApp);
