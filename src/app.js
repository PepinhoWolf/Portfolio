import { setTextTranslations, setRolesLoop } from "./features/language.js";
import renderProjects from "./features/projects.js";
import { devInfo } from "./data/dev-info.js";

let selectedLanguage = "en";
const languageSelect = document.querySelector(".js-language-select");
const copyButton = document.querySelector(".js-copy-button");
const themeToggle = document.querySelector(".js-theme-toggle");
const savedTheme = localStorage.getItem("theme");
let currentTheme = savedTheme === "light" ? "light" : "dark";
document.documentElement.dataset.theme = currentTheme;

async function insertSVGIcon(containerClassName, iconName, link = "") {
  const containerEl = document.querySelector(`.${containerClassName}`);
  const linkEl = document.createElement("a");

  linkEl.href = link;
  linkEl.target = "_blank";

  try {
    const response = await fetch(`images/${iconName}.svg`);
    const svgText = await response.text();
    linkEl.innerHTML = svgText;
  } catch (error) {
    console.error(`Could not load SVG: ${iconName}`, error);
  }

  containerEl.appendChild(linkEl);
}

function insertAllIcons() {
  return Promise.all(
    devInfo.socialLinks.map(({ icon, url }) =>
      insertSVGIcon("js-social-links", icon, url)
    )
  );
}

document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

// Mail basic obfuscation, hello to those who want to read it. It isn't very secure but enough for most scrappers. :)
function getFullEmail() {
  return devInfo.emailFragments.join("");
}

function initializeApp() {
  setTextTranslations();
  setRolesLoop();

  themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = currentTheme;
    themeToggle.setAttribute("aria-pressed", String(currentTheme === "light"));
    localStorage.setItem("theme", currentTheme);
  });

  languageSelect.addEventListener("change", () => {
    selectedLanguage = languageSelect.value;
    setTextTranslations(selectedLanguage);
    setRolesLoop(selectedLanguage);
    renderProjects(selectedLanguage);
  });

  copyButton.addEventListener("click", () => {
    navigator.clipboard.writeText(getFullEmail());
  });

  renderProjects(selectedLanguage);
  insertAllIcons();
}
