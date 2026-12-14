import projects from "../data/projects.js";
import language from "../data/language.js";

export default function renderProjects(selectedLanguage = "en") {
  const projectContainer = document.querySelector(".js-projects-container");
  projectContainer.innerHTML = projects
    .filter((project) => project.show)
    .map(
      (project) => `
      <div class="project-card">
        <h3>${project.title[selectedLanguage]}</h3>
        <p>${project.description[selectedLanguage]}</p>
        <a href="${project.link}" target="_blank">${language.projects.viewProject[selectedLanguage]}</a>
      </div>
    `,
    )
    .join("");
}
