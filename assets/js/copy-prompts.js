document.addEventListener("click", async (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-copy-target]")
    : null;
  if (!button) return;

  const prompt = document.getElementById(button.dataset.copyTarget);
  const feedback = document.getElementById(button.dataset.copyFeedback);
  if (!prompt || !feedback) {
    console.error("No se encontró el texto o el aviso asociado al botón de copia.");
    return;
  }

  try {
    if (!navigator.clipboard || !window.isSecureContext) {
      throw new Error("El portapapeles no está disponible en este contexto.");
    }
    await navigator.clipboard.writeText(prompt.textContent.trim());
    feedback.textContent = "Prompt copiado al portapapeles.";
  } catch (error) {
    feedback.textContent = "No se pudo copiar. Selecciona el prompt y cópialo manualmente.";
    console.error("Error al copiar el prompt:", error);
  }
});
