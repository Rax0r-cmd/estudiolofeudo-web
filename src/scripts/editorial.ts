import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { PRACTICE_AREAS } from '../data/estudio';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Lenis Smooth Scrolling synced with GSAP ScrollTrigger
let lenis: Lenis | null = null;

if (!prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// Smooth anchor navigation via Lenis
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    event.preventDefault();

    if (href === '#inicio') {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });
});

// 2. GSAP Opening & ScrollTrigger Choreography
if (!prefersReducedMotion) {
  const heroTitle = document.querySelector('[data-gsap="hero-title"]');
  const heroThesis = document.querySelector('[data-gsap="hero-thesis"]');
  const heroPhoto = document.querySelector('[data-gsap="hero-photo"]');

  const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (heroTitle) {
    introTl.from(heroTitle, { y: 24, duration: 0.85 }, 0);
  }
  if (heroThesis) {
    introTl.from(heroThesis, { y: 18, duration: 0.75 }, 0.15);
  }
  if (heroPhoto) {
    introTl.from(heroPhoto, { y: 18, duration: 0.65, ease: 'power3.out' }, 0.05);
  }

  // Architectural plate parallax
  const parallaxImg = document.querySelector<HTMLElement>('[data-gsap="parallax"]');
  if (parallaxImg && parallaxImg.parentElement) {
    gsap.fromTo(
      parallaxImg,
      { scale: 1.08, yPercent: -5 },
      {
        scale: 1.08,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxImg.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  // Subtle reveal choreography (immediateRender: false keeps off-screen elements visible until scrolled)
  document.querySelectorAll<HTMLElement>('[data-gsap="reveal"], [data-gsap="manifesto"]').forEach((el) => {
    gsap.from(el, {
      y: 22,
      duration: 0.75,
      ease: 'power3.out',
      immediateRender: false,
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
  });
}

// 3. Mobile menu toggle
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const primaryNav = document.getElementById('primary-nav');
const topHeaderEl = document.querySelector<HTMLElement>('.top-header');

function setMenuOpen(open: boolean) {
  if (!menuToggle || !primaryNav) return;
  primaryNav.classList.toggle('is-open', open);
  topHeaderEl?.classList.toggle('is-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Cerrar' : 'Menú';
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !primaryNav.classList.contains('is-open');
    setMenuOpen(isOpen);
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      primaryNav.classList.contains('is-open') &&
      topHeaderEl &&
      !topHeaderEl.contains(e.target as Node)
    ) {
      setMenuOpen(false);
    }
  });
}

// 4. Horizontal Header scroll progress, scrolled state & active section indicator
const topHeader = document.querySelector<HTMLElement>('.top-header');
const headerProgress = document.getElementById('spine-progress');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link'));
const trackedSections = navLinks
  .map((link) => (link.dataset.section ? document.getElementById(link.dataset.section) : null))
  .filter((el): el is HTMLElement => Boolean(el));

function updateScrollHeader() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

  if (topHeader) {
    topHeader.classList.toggle('is-scrolled', scrollTop > 36);
  }

  if (headerProgress) {
    headerProgress.style.width = `${pct}%`;
  }

  let currentId = '';
  const offset = window.innerHeight * 0.35;
  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollTop + offset) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('is-current', link.dataset.section === currentId);
  });
}

window.addEventListener('scroll', updateScrollHeader, { passive: true });
window.addEventListener('resize', updateScrollHeader, { passive: true });
updateScrollHeader();

// 5. Practice Index interaction with GSAP dossier transition
const areaMap = new Map(PRACTICE_AREAS.map((a) => [a.id, a]));
const practiceRows = Array.from(document.querySelectorAll<HTMLButtonElement>('.practice-row'));
const dossierPanel = document.getElementById('panel-practica');
const dossierCode = document.getElementById('dossier-code');
const dossierTitle = document.getElementById('dossier-title');
const dossierDesc = document.getElementById('dossier-description');
const dossierDeliverables = document.getElementById('dossier-deliverables');
const dossierCta = document.getElementById('dossier-cta');
const areaSelect = document.getElementById('client-area') as HTMLSelectElement | null;

function selectPracticeArea(row: HTMLButtonElement) {
  const key = row.dataset.area;
  const data = key ? areaMap.get(key) : undefined;
  if (!data) return;

  practiceRows.forEach((btn) => {
    const active = btn === row;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const applyContent = () => {
    if (dossierPanel) dossierPanel.setAttribute('aria-labelledby', row.id);
    if (dossierCode) dossierCode.textContent = data.code;
    if (dossierTitle) dossierTitle.textContent = data.title;
    if (dossierDesc) dossierDesc.textContent = data.description;
    if (dossierDeliverables) {
      dossierDeliverables.innerHTML = '';
      data.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        dossierDeliverables.appendChild(li);
      });
    }
    if (dossierCta) {
      dossierCta.dataset.prefill = data.selectValue;
    }
  };

  if (!prefersReducedMotion && dossierPanel) {
    gsap.fromTo(
      dossierPanel,
      { opacity: 0.4, y: 8 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', onStart: applyContent }
    );
  } else {
    applyContent();
  }
}

practiceRows.forEach((row, index) => {
  row.addEventListener('click', () => selectPracticeArea(row));
  row.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = practiceRows[(index + 1) % practiceRows.length];
      next.focus();
      selectPracticeArea(next);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = practiceRows[(index - 1 + practiceRows.length) % practiceRows.length];
      prev.focus();
      selectPracticeArea(prev);
    }
  });
});

if (dossierCta && areaSelect) {
  dossierCta.addEventListener('click', () => {
    if (dossierCta.dataset.prefill) {
      areaSelect.value = dossierCta.dataset.prefill;
    }
  });
}

// 6. Consultation form validation & real email delivery via FormSubmit
const form = document.getElementById('consultation-form') as HTMLFormElement | null;
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement | null;

if (form && formStatus) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('client-name') as HTMLInputElement;
    const emailInput = document.getElementById('client-email') as HTMLInputElement;
    const summaryInput = document.getElementById('client-summary') as HTMLTextAreaElement;
    const errorName = document.getElementById('error-name')!;
    const errorEmail = document.getElementById('error-email')!;
    const errorSummary = document.getElementById('error-summary')!;

    let valid = true;

    if (!nameInput.value.trim()) {
      errorName.textContent = 'Indique su nombre y apellido.';
      valid = false;
    } else {
      errorName.textContent = '';
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errorEmail.textContent = 'Ingrese un correo electrónico válido.';
      valid = false;
    } else {
      errorEmail.textContent = '';
    }

    if (summaryInput.value.trim().length < 15) {
      errorSummary.textContent = 'Incluya una breve síntesis de al menos 15 caracteres.';
      valid = false;
    } else {
      errorSummary.textContent = '';
    }

    if (!valid) {
      formStatus.hidden = true;
      return;
    }

    const selectedArea = areaSelect ? areaSelect.value : 'Consulta general';
    const clientName = nameInput.value.trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Enviando consulta...</span><span class="loader" aria-hidden="true"></span>';
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '58976c3b-5a8b-4fed-b912-9adfd93246ca',
          subject: `Nueva consulta web (${selectedArea}) — Estudio Lofeudo`,
          from_name: 'Estudio Lofeudo Web',
          replyto: emailVal,
          Nombre: clientName,
          Correo: emailVal,
          Materia: selectedArea,
          Consulta: summaryInput.value.trim(),
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error('Error al enviar');
      }

      formStatus.textContent = `Gracias, ${clientName}. Su consulta sobre ${selectedArea} fue enviada correctamente.`;
      formStatus.hidden = false;
      form.reset();
    } catch {
      formStatus.textContent =
        'No se pudo enviar automáticamente en este momento. Puede escribir directo a Analofeudo@hotmail.com o por WhatsApp al 2235 224 942.';
      formStatus.hidden = false;
    } finally {
      window.clearTimeout(timeoutId);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Enviar consulta <span aria-hidden="true">→</span>';
      }
    }
  });
}
