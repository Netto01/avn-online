/**
 * Configuração do link de agendamento.
 * Substitua o valor abaixo pelo seu link de WhatsApp, agenda online ou formulário
 * (ex.: "https://wa.me/5563999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação.").
 */
const BOOKING_URL = "";

/**
 * Configuração do vídeo de apresentação no início da página.
 * Cole uma URL de embed (YouTube/Vimeo, ex.: "https://www.youtube.com/embed/SEU_ID")
 * ou o caminho de um arquivo .mp4 local (ex.: "./video-apresentacao.mp4").
 */
const VIDEO_URL = "";

document.addEventListener("DOMContentLoaded", () => {
  initBookingLinks();
  initIntroVideo();
  initFaqAccordion();
  initMobileMenu();
  initScrollSpy();
});

function initIntroVideo() {
  if (!VIDEO_URL) return;
  const frame = document.getElementById("introVideoFrame");
  if (!frame) return;

  const isVideoFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(VIDEO_URL);
  if (isVideoFile) {
    frame.innerHTML = `<video src="${VIDEO_URL}" controls playsinline preload="metadata"></video>`;
  } else {
    frame.innerHTML = `<iframe src="${VIDEO_URL}" title="Vídeo de apresentação" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
}

function initBookingLinks() {
  if (!BOOKING_URL) return;

  document.querySelectorAll(".js-booking-link").forEach((link) => {
    link.setAttribute("href", BOOKING_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".hz-faq-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;

      // Fecha os demais itens para manter a leitura limpa
      triggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          if (other.nextElementSibling) {
            other.nextElementSibling.hidden = true;
          }
        }
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      if (panel) {
        panel.hidden = isOpen;
      }
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initScrollSpy() {
  const navLinks = document.querySelectorAll(".hz-nav-links .hz-pill");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
