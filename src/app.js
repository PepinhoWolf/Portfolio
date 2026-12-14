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

// DOM elements
const languageSelect = document.querySelector(".js-language-select");
const copyButton = document.querySelector(".js-copy-button");
const themeToggle = document.querySelector(".js-theme-toggle");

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
  copyButton.addEventListener("click", () => {
    navigator.clipboard.writeText(getFullEmail());
  });
}

function setupEventListeners() {
  setupThemeToggle();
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
