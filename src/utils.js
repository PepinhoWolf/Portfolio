// SVG icons
export async function insertSVGIcon(
  containerClassName,
  iconName,
  Name,
  link = "",
) {
  const containerEl = document.querySelector(`.${containerClassName}`);
  if (!containerEl) return;

  const linkEl = document.createElement("a");
  linkEl.href = link;
  linkEl.target = "_blank";
  linkEl.classList.add("icon");
  linkEl.setAttribute("aria-label", Name);
  linkEl.setAttribute("title", Name);
  linkEl.setAttribute("width", "24");
  linkEl.setAttribute("height", "24");
  containerEl.appendChild(linkEl);

  try {
    const response = await fetch(`images/${iconName}.svg`);
    const svgText = await response.text();
    linkEl.innerHTML = svgText;
  } catch (error) {
    console.error(`Could not load SVG: ${iconName}`, error);
  }
}
