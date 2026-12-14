import { devInfo } from "../data/dev-info.js";
import { insertSVGIcon } from "../utils.js";

let rolesIntervalId;

// Email
// Basic obfuscation for those who read the source; it isn't strongly secure.
export function getFullEmail() {
  return devInfo.emailFragments.join("");
}

// DOM content
export function setDevName() {
  const devNameEl = document.querySelector(".js-dev-name");
  if (!devNameEl) return;

  devNameEl.textContent = devInfo.name;
}

export function setDevDescriptionText(language = "en") {
  const descriptionEl = document.querySelector(".js-about-text");
  if (!descriptionEl) return;

  descriptionEl.textContent = devInfo.aboutMe[language];
}

export function setRolesLoop(language = "en") {
  const rolesEl = document.querySelector(".js-greeting-role");
  if (!rolesEl) return;

  clearInterval(rolesIntervalId);

  const rolesValues = devInfo.rolesValues[language];
  const eeRoleValues = devInfo.EERoleValues[language];
  const minLoopCount = 5;
  const eeChance = 0.05;

  let roleIndex = 0;
  let eeRoleIndex = Math.floor(Math.random() * eeRoleValues.length);
  let loopCounter = 0;
  let canShowEeRole = false;

  rolesEl.textContent = rolesValues[0];

  rolesIntervalId = setInterval(() => {
    if (loopCounter > minLoopCount) canShowEeRole = true;

    const selectedRole =
      canShowEeRole && Math.random() < eeChance
        ? eeRoleValues[eeRoleIndex]
        : rolesValues[roleIndex];

    rolesEl.textContent = selectedRole;

    roleIndex = (roleIndex + 1) % rolesValues.length;
    eeRoleIndex = (eeRoleIndex + 1) % eeRoleValues.length;
    loopCounter++;
  }, 2000);
}

export function setSkills(language = "en") {
  const skillsEl = document.querySelector(".js-skills");
  if (!skillsEl) return;

  skillsEl.innerHTML = devInfo.skills[language]
    .map((skill) => `<li>${skill}</li>`)
    .join("");
}

export function insertAllSocialIcons() {
  return Promise.all(
    devInfo.socialLinks.map(({ icon, url, name }) =>
      insertSVGIcon("js-social-links", icon, name, url, true),
    ),
  );
}

export function insertAllTechIcons() {
  return Promise.all(
    devInfo.techStack.map(({ icon, url, name }) =>
      insertSVGIcon("js-tech-links", icon, name, url, false),
    ),
  );
}
