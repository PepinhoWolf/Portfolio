import translations from "../data/language.js"

let rolesIntervalId;

// Custom translation tools, no dependencies here!
function t(key, selectedLanguage = "en") {
  const value = key.split('.').reduce((obj, part) => obj?.[part], translations);
  return value?.[selectedLanguage];
}


export function setTextTranslations(selectedLanguage = "en") {
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.dataset.translate;
    const value = t(key, selectedLanguage);
    if (value) {
      if (value.includes('<')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });
}


export function setRolesLoop(selectedLanguage = "en") {
  const rolesEl = document.querySelector(".js-greeting-role");
  if (!rolesEl) return;

  clearInterval(rolesIntervalId);

  const rolesValues = translations.rolesValues[selectedLanguage];
  const EERoleValues = translations.EERoleValues[selectedLanguage];

  let selectedRole = rolesValues[0];
  rolesEl.textContent = selectedRole;

  let roleIndex = 0;
  let EEroleIndex = Math.floor(Math.random() * EERoleValues.length);
  let roleLoopCounter = 0;
  let allowedRoleEE = false;

  rolesIntervalId = setInterval(() => {
    if (roleLoopCounter > 5) allowedRoleEE = true;

    const randomNum = Math.random();
    if (allowedRoleEE && randomNum < 0.05) {
      selectedRole = EERoleValues[EEroleIndex];
    } else {
      selectedRole = rolesValues[roleIndex];
    }

    rolesEl.textContent = selectedRole;

    roleIndex = (roleIndex + 1) % rolesValues.length;
    EEroleIndex = (EEroleIndex + 1) % EERoleValues.length;
    roleLoopCounter++;
  }, 2000);
}