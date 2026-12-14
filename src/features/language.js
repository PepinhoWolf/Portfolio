import translations from "../data/language.js";

// Custom translation tools, no dependencies here!
function t(key, selectedLanguage = "en") {
  const value = key.split(".").reduce((obj, part) => obj?.[part], translations);
  return value?.[selectedLanguage];
}

export default function setTextTranslations(selectedLanguage = "en") {
  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.dataset.translate;
    const value = t(key, selectedLanguage);
    if (value) {
      if (value.includes("<")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });
}
