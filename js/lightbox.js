document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const triggers = document.querySelectorAll(".preuve-btn");

  if (!lightbox || !lightboxImg || !closeBtn || triggers.length === 0) {
    return;
  }

  function openLightbox(trigger) {
    const img = trigger.querySelector("img");
    if (!img) {
      return;
    }

    const figure = trigger.closest("figure");
    const figcaption = figure ? figure.querySelector("figcaption") : null;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = figcaption ? figcaption.textContent : img.alt;
    lightbox.showModal();
  }

  function closeLightbox() {
    lightbox.close();
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  closeBtn.addEventListener("click", closeLightbox);

  // Fermer en cliquant sur l'arrière-plan sombre autour de l'image
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
});
