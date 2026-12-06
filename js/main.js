/**
 * Odontologia Dra. Iza Rodriguez — Interatividade, Comparador Antes & Depois e Renderização Dinâmica
 */
(function () {
  "use strict";

  if (typeof CLINIC_CONFIG === "undefined") {
    console.error("CLINIC_CONFIG não encontrado. Verifique o carregamento de js/config.js.");
    return;
  }

  /**
   * Gera URL oficial do WhatsApp com mensagem codificada.
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    const number = CLINIC_CONFIG.contact.whatsappNumber;
    const text = encodeURIComponent(message || CLINIC_CONFIG.messages.defaultEvaluation);
    return `https://wa.me/${number}?text=${text}`;
  }

  /**
   * Retorna o ícone SVG correspondente à especialidade.
   * @param {string} iconName
   * @returns {string}
   */
  function getTreatmentIcon(iconName) {
    const icons = {
      sparkles: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"/></svg>`,
      sun: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/></svg>`,
      shield: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>`,
      smile: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"/></svg>`,
      heart: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>`,
      feather: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg>`,
    };
    return icons[iconName] || icons.sparkles;
  }

  /**
   * Hidrata textos e links globais com os dados de CLINIC_CONFIG.
   */
  function hydrateClinicData() {
    const fieldMap = {
      addressShort: CLINIC_CONFIG.contact.addressShort,
      addressFull: CLINIC_CONFIG.contact.addressFull,
      neighborhoodNote: CLINIC_CONFIG.contact.neighborhoodNote,
      hours: CLINIC_CONFIG.contact.hours,
      whatsappFormatted: CLINIC_CONFIG.contact.whatsappFormatted,
      instagramHandle: CLINIC_CONFIG.contact.instagramHandle,
      responsibleNotice: CLINIC_CONFIG.responsibleNotice,
    };

    document.querySelectorAll("[data-clinic]").forEach((el) => {
      const key = el.getAttribute("data-clinic");
      if (fieldMap[key]) {
        el.textContent = fieldMap[key];
      }
    });

    const defaultWhatsAppHref = buildWhatsAppUrl(CLINIC_CONFIG.messages.defaultEvaluation);
    document.querySelectorAll("[data-whatsapp-default]").forEach((link) => {
      link.setAttribute("href", defaultWhatsAppHref);
    });

    const beforeAfterCta = document.getElementById("before-after-cta");
    if (beforeAfterCta) {
      beforeAfterCta.setAttribute(
        "href",
        buildWhatsAppUrl(CLINIC_CONFIG.messages.beforeAfterEvaluation)
      );
    }

    document.querySelectorAll("[data-instagram-link]").forEach((link) => {
      link.setAttribute("href", CLINIC_CONFIG.contact.instagramUrl);
    });

    document.querySelectorAll("[data-maps-link]").forEach((link) => {
      link.setAttribute("href", CLINIC_CONFIG.contact.mapsUrl);
    });

    const mapIframe = document.getElementById("clinic-map-iframe");
    if (mapIframe && CLINIC_CONFIG.contact.mapsEmbedUrl) {
      mapIframe.setAttribute("src", CLINIC_CONFIG.contact.mapsEmbedUrl);
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Renderiza os 6 cards de especialidades e popula o select do formulário.
   */
  function renderTreatments() {
    const grid = document.getElementById("treatments-grid");
    const select = document.getElementById("patient-treatment");

    if (grid) {
      grid.innerHTML = CLINIC_CONFIG.treatments
        .map((item, idx) => {
          const waUrl = buildWhatsAppUrl(
            item.whatsappMessage || `${CLINIC_CONFIG.messages.treatmentPrefix} ${item.title}.`
          );
          const delayClass = idx > 0 ? `reveal-delay-${Math.min(idx, 5)}` : "";
          const highlightsHtml = (item.highlights || [])
            .map(
              (hl) => `
              <li class="flex items-center gap-2.5 text-xs text-clinic-muted">
                <span class="w-1.5 h-1.5 rounded-full bg-clinic-gold shrink-0"></span>
                <span>${hl}</span>
              </li>`
            )
            .join("");

          return `
            <article class="clinic-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between reveal ${delayClass}">
              <div>
                <div class="flex items-center justify-between gap-3 mb-5">
                  <div class="w-12 h-12 rounded-2xl bg-clinic-sand text-clinic-primary border border-clinic-sandBorder/70 flex items-center justify-center">
                    ${getTreatmentIcon(item.icon)}
                  </div>
                  <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-clinic-cream text-clinic-goldDark border border-clinic-sandBorder">
                    ${item.shortTag}
                  </span>
                </div>

                <h3 class="font-display font-bold text-lg sm:text-xl text-clinic-ink leading-snug">
                  ${item.title}
                </h3>

                <p class="mt-3 text-sm text-clinic-muted leading-relaxed">
                  ${item.description}
                </p>

                <ul class="mt-5 space-y-2 border-t border-stone-200/70 pt-4">
                  ${highlightsHtml}
                </ul>
              </div>

              <div class="mt-7 pt-2">
                <a
                  href="${waUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-clinic-primary bg-clinic-sand hover:bg-clinic-primary hover:text-white border border-clinic-sandBorder hover:border-clinic-primary btn-tactile"
                >
                  <span>Agendar este tratamento</span>
                  <svg class="w-4 h-4 arrow-slide" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (select) {
      select.innerHTML = CLINIC_CONFIG.treatments
        .map((item) => `<option value="${item.title}">${item.title}</option>`)
        .join("");
    }
  }

  /**
   * Renderiza a galeria de fotos reais da clínica com clique para abrir o lightbox.
   */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = CLINIC_CONFIG.gallery
      .map((photo, index) => {
        const delayClass =
          index === 1 ? "reveal-delay-1" : index === 2 ? "reveal-delay-2" : index === 3 ? "reveal-delay-3" : "";

        return `
          <button
            type="button"
            data-gallery-index="${index}"
            class="gallery-item group text-left rounded-3xl overflow-hidden bg-clinic-ink border border-stone-200/70 shadow-xl shadow-stone-900/5 hover:shadow-2xl transition-shadow focus:outline-none focus:ring-2 focus:ring-clinic-primary reveal ${delayClass}"
            aria-label="Ampliar foto: ${photo.title}"
          >
            <div class="relative aspect-[4/5] overflow-hidden">
              <img
                src="${photo.src}"
                alt="${photo.title}"
                class="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-clinic-ink/85 via-clinic-ink/20 to-transparent"></div>
              <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-clinic-primary backdrop-blur-sm">
                ${photo.category}
              </span>
              <span class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-clinic-ink/60 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-clinic-primary transition-all">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                </svg>
              </span>
              <div class="absolute inset-x-0 bottom-0 p-5">
                <h3 class="font-display font-bold text-white text-base leading-snug">
                  ${photo.title}
                </h3>
                <p class="text-xs text-slate-200/90 mt-1 line-clamp-2">
                  ${photo.caption}
                </p>
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  /**
   * Renderiza os depoimentos de pacientes.
   */
  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid || !CLINIC_CONFIG.testimonials) return;

    grid.innerHTML = CLINIC_CONFIG.testimonials
      .map((item, idx) => {
        const delayClass = idx > 0 ? `reveal-delay-${idx}` : "";
        return `
          <article class="clinic-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden reveal ${delayClass}">
            <span class="pointer-events-none absolute top-4 right-5 font-serif text-5xl leading-none text-clinic-gold/20 select-none" aria-hidden="true">&ldquo;</span>
            <div>
              <div class="flex items-center gap-1 text-clinic-gold mb-4" aria-label="Avaliação 5 estrelas">
                ${'<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>'.repeat(5)}
              </div>
              <p class="text-sm text-clinic-muted leading-relaxed">
                "${item.quote}"
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-stone-200/70">
              <p class="font-display font-bold text-sm text-clinic-ink">${item.name}</p>
              <p class="text-xs text-clinic-muted mt-0.5">${item.treatment} • ${item.location}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /**
   * Inicializa o comparador interativo Antes & Depois.
   */
  function initBeforeAfterSlider() {
    const range = document.getElementById("ba-range");
    const afterWrapper = document.getElementById("ba-after-wrapper");
    const divider = document.getElementById("ba-divider-line");
    const handle = document.getElementById("ba-handle");

    if (!range || !afterWrapper || !divider || !handle) return;

    function updatePosition(value) {
      const pct = Math.min(95, Math.max(5, Number(value) || 50));
      afterWrapper.style.clipPath = `inset(0 0 0 ${pct}%)`;
      divider.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
    }

    updatePosition(range.value);
    range.addEventListener("input", (event) => updatePosition(event.target.value));
  }

  /**
   * Controle do menu mobile estilo App (Drawer lateral da direita) e cabeçalho inteligente.
   */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const overlay = document.getElementById("mobile-drawer-overlay");
    const closeBtn = document.getElementById("mobile-drawer-close");

    let isDrawerOpen = false;

    function setDrawerOpen(open) {
      if (!drawer || !overlay || !menuBtn) return;
      isDrawerOpen = open;
      drawer.classList.toggle("is-open", open);
      overlay.classList.toggle("is-open", open);
      menuBtn.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      overlay.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuBtn && drawer && overlay) {
      menuBtn.addEventListener("click", () => setDrawerOpen(!isDrawerOpen));
      overlay.addEventListener("click", () => setDrawerOpen(false));
      if (closeBtn) closeBtn.addEventListener("click", () => setDrawerOpen(false));

      drawer.querySelectorAll(".mobile-nav-link, a[data-whatsapp-default]").forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isDrawerOpen) {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 18);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /**
   * Lightbox modal acessível para ampliar imagens da galeria.
   */
  function initLightbox() {
    const modal = document.getElementById("lightbox-modal");
    const imgEl = document.getElementById("lightbox-image");
    const titleEl = document.getElementById("lightbox-title");
    const categoryEl = document.getElementById("lightbox-category");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (!modal || !imgEl) return;

    let currentIndex = 0;
    const photos = CLINIC_CONFIG.gallery || [];

    function renderSlide(index) {
      if (!photos.length) return;
      currentIndex = (index + photos.length) % photos.length;
      const item = photos[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.title;
      if (titleEl) titleEl.textContent = item.title;
      if (categoryEl) categoryEl.textContent = item.category;
      if (captionEl) captionEl.textContent = item.caption;
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
    }

    function openLightbox(index) {
      renderSlide(index);
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-gallery-index]");
      if (trigger) {
        const idx = Number(trigger.getAttribute("data-gallery-index"));
        if (!Number.isNaN(idx)) {
          openLightbox(idx);
        }
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.classList.contains("hidden")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  /**
   * Máscara simples de telefone brasileiro e envio do formulário rápido para o WhatsApp.
   */
  function initWhatsAppForm() {
    const form = document.getElementById("whatsapp-form");
    const nameInput = document.getElementById("patient-name");
    const phoneInput = document.getElementById("patient-phone");
    const treatmentSelect = document.getElementById("patient-treatment");
    const periodSelect = document.getElementById("patient-period");
    const feedback = document.getElementById("form-feedback");

    if (!form) return;

    if (phoneInput) {
      phoneInput.addEventListener("input", () => {
        let digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
        if (digits.length > 6) {
          digits = digits.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
        } else if (digits.length > 2) {
          digits = digits.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
        }
        phoneInput.value = digits;
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = (nameInput?.value || "").trim();
      const phone = (phoneInput?.value || "").trim();
      const treatment = treatmentSelect?.value || "Avaliação Odontológica";
      const period = periodSelect?.value || "Manhã";

      if (!name || phone.replace(/\D/g, "").length < 10) {
        if (feedback) {
          feedback.textContent = "Por favor, informe seu nome e um telefone/WhatsApp válido com DDD.";
          feedback.classList.remove("hidden");
        }
        return;
      }

      if (feedback) {
        feedback.classList.add("hidden");
      }

      const composedMessage = [
        `Olá! Gostaria de agendar uma avaliação na ${CLINIC_CONFIG.clinicName}.`,
        "",
        `• Nome: ${name}`,
        `• Telefone: ${phone}`,
        `• Tratamento de interesse: ${treatment}`,
        `• Melhor turno: ${period}`,
      ].join("\n");

      const url = buildWhatsAppUrl(composedMessage);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /**
   * Animações suaves de entrada (.reveal) como aprimoramento progressivo:
   * todos os cards dinâmicos já são renderizados imediatamente no DOMContentLoaded
   * e nunca ficam travados invisíveis no mobile.
   */
  function initScrollReveal() {
    const revealElements = Array.from(document.querySelectorAll(".reveal"));
    if (!revealElements.length) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => {
        el.classList.remove("reveal-pending");
        el.classList.add("is-visible");
      });
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 80px 0px",
      }
    );

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Se o elemento já está visível (ou acima da viewport), exibe imediatamente
      if (rect.top < viewportHeight + 60) {
        el.classList.remove("reveal-pending");
        el.classList.add("is-visible");
      } else {
        el.classList.add("reveal-pending");
        observer.observe(el);
      }
    });

    // Segurança extra para mobile: garante que nenhum elemento fique oculto caso o scroll ocorra muito rápido
    window.addEventListener(
      "scroll",
      () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        document.querySelectorAll(".reveal.reveal-pending").forEach((el) => {
          if (el.getBoundingClientRect().top < vh + 120) {
            el.classList.remove("reveal-pending");
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateClinicData();
    renderTreatments();
    renderGallery();
    renderTestimonials();
    initBeforeAfterSlider();
    initNavigation();
    initLightbox();
    initWhatsAppForm();
    initScrollReveal();
  });
})();
