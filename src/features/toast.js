export default function setupToast() {
  const toast = document.querySelector("[data-toast]");

  if (!toast) {
    throw new Error("Toast element is missing from the page.");
  }

  let timeoutId;

  return function showToast(message, type = "info") {
    window.clearTimeout(timeoutId);
    toast.textContent = message;
    toast.dataset.type = type;
    toast.classList.add("is-visible");
    timeoutId = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.textContent = "";
      toast.removeAttribute("data-type");
    }, 3500);
  };
}
