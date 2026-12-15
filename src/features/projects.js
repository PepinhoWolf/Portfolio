import projects from "../data/projects.js";
import language from "../data/language.js";
import { devInfo } from "../data/dev-info.js";

export default function renderProjects(selectedLanguage = "en") {
  const projectContainer = document.querySelector(".js-projects-container");
  if (!projectContainer) return;

  /*
   * Future project filtering can reuse this pattern:
   *
   * function filterProjectsByTech(techName) {
   *   return projects.filter((project) =>
   *     project.show &&
   *     project.techStack.some(
   *       (tech) => tech.toLowerCase() === techName.toLowerCase(),
   *     ),
   *   );
   * }
   */

  projectContainer.innerHTML = projects
    .filter((project) => project.show)
    .map((project) => {
      const title = project.title[selectedLanguage];
      const imagePath = project.imageFolder
        ? `images/${project.imageFolder}/01.webp`
        : "";
      const media = imagePath
        ? `<img src="${imagePath}" alt="${title}" width="1280" height="720" loading="lazy" />`
        : `<div class="project-card-placeholder" aria-hidden="true"><span>${title
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 3)}</span></div>`;
      const techIcons = project.techStack
        .map((techName) => {
          const tech = devInfo.techStack.find(
            ({ name }) => name.toLowerCase() === techName.toLowerCase(),
          );
          if (!tech) return "";

          return `
            <a class="project-tech-icon" href="${tech.url}" target="_blank" rel="noopener noreferrer" aria-label="${tech.name}" title="${tech.name}">
              <img src="images/${tech.icon}.svg" alt="" width="24" height="24" />
            </a>
          `;
        })
        .join("");
      const projectLink = project.link
        ? `<a class="project-card-link" href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="${language.projects.viewProject[selectedLanguage]}: ${title}">${language.projects.viewProject[selectedLanguage]}<span aria-hidden="true">↗</span></a>`
        : "";
      const cardAccessibility = project.link
        ? ` tabindex="0" role="link" aria-label="${language.projects.viewProject[selectedLanguage]}: ${title}" data-project-link="${project.link}"`
        : "";

      return `
        <article class="project-card"${cardAccessibility}>
          <div class="project-card-media">
            ${media}
            <div class="project-card-shade"></div>
            <h3 class="project-card-title">${title}</h3>
          </div>
          <div class="project-card-content">
            <p>${project.description[selectedLanguage]}</p>
            <div class="project-card-footer">
              <div class="project-tech-list" aria-label="${language.techStack.title[selectedLanguage]}">${techIcons}</div>
              ${projectLink}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  projectContainer
    .querySelectorAll(".project-card[data-project-link]")
    .forEach((card) => {
      const openProject = () => {
        window.open(card.dataset.projectLink, "_blank", "noopener,noreferrer");
      };

      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        openProject();
      });

      card.addEventListener("keydown", (event) => {
        if (event.target !== card) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProject();
        }
      });
    });

  projectContainer
    .querySelectorAll(".project-card-media img")
    .forEach((image) => {
      image.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "project-card-placeholder";
        fallback.setAttribute("aria-label", image.alt);

        const initials = document.createElement("span");
        initials.setAttribute("aria-hidden", "true");
        initials.textContent = image.alt
          .split(" ")
          .map((word) => word[0])
          .join("")
          .slice(0, 3);

        fallback.appendChild(initials);
        image.replaceWith(fallback);
      });
    });
}
