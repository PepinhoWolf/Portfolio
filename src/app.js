import { setTextTranslations, setRolesLoop } from "./features/language.js";
import renderProjects from "./features/projects.js";
import { devInfo } from "./data/dev-info.js";

let selectedLanguage = "en";
const languageSelect = document.querySelector(".js-language-select");
const copyButton = document.querySelector(".js-copy-button");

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
