// SVG icons
export async function insertSVGIcon(
  containerClassName,
  iconName,
  name,
  link = "",
  includeName = false,
) {
  const containerEl = document.querySelector(`.${containerClassName}`);
  if (!containerEl) return;

  const linkEl = document.createElement("a");
  linkEl.href = link;
  linkEl.target = "_blank";
  linkEl.classList.add("icon");
  linkEl.setAttribute("aria-label", name);
  linkEl.setAttribute("title", name);
  linkEl.setAttribute("width", "24");
  linkEl.setAttribute("height", "24");
  linkEl.classList.toggle("icon-with-name", includeName);
  containerEl.appendChild(linkEl);

  try {
    const response = await fetch(`images/${iconName}.svg`);
    const svgText = await response.text();
    linkEl.innerHTML = svgText;
    if (includeName) {
      const nameEl = document.createElement("span");
      nameEl.textContent = name;
      linkEl.appendChild(nameEl);
    }
  } catch (error) {
    console.error(`Could not load SVG: ${iconName}`, error);
  }
}
