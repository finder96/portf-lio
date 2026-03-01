// ====== ANO AUTOMÁTICO ======
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

// ====== TEMA ======
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}
function updateThemeIcon() {
  themeBtn.textContent = currentTheme() === "light" ? "☀️" : "🌙";
}
updateThemeIcon();
themeBtn.addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  if (next === "dark") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", "light");
  localStorage.setItem("theme", next);
  updateThemeIcon();
});

// ====== HAMBURGER MENU ======
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("is-open");
  menuBtn.classList.toggle("is-open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});

// Fecha o menu ao clicar em um link
mobileNav.querySelectorAll(".mobile-nav__link").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    menuBtn.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

// ====== TRADUÇÃO ======
const langBtn = document.getElementById("langBtn");

const translations = {
  pt: {
    navSobre: "Sobre",
    navProjetos: "Projetos",
    navServicos: "Serviços",
    navContato: "Contato",
    badge: "Disponível para home office / freelance",
    title: "Lucas Finder.",
    subtitle: "Gestor de tráfego pago e editor de vídeo. Ajudo marcas a crescer com criativos, campanhas e conteúdo curto (Shorts/Reels).",
    resumo: "Resumo rápido",
    resumo1: "🎯 Tráfego pago (Meta Ads / Google Ads)",
    resumo2: "📊 Análise e otimização (GA4 / métricas)",
    resumo3: "🎬 Edição para Shorts/Reels (Premiere / AE / DaVinci)",
    resumo4: "⚡ Execução rápida + padrão visual",
    sobreTitulo: "Sobre",
    sobreTexto: "Sou gestor de tráfego pago independente e editor de vídeo. Já atuei como Analista de Marketing Pleno, com experiência em operação internacional (EUA), unindo estratégia, criação e otimização com foco em resultado. Gosto de trabalhar com metas claras, testes constantes e melhorias baseadas em dados.",
    sobreAnosLabel: "anos de experiência",
    sobreMercadosLabel: "mercados atendidos",
    sobrePlataformasLabel: "plataformas principais",
    projetosTitulo: "Projetos",
    projetosSub: "Clique nos cards para ver os detalhes de cada projeto.",
    servicosTitulo: "Serviços",
    servicoCta: "Solicitar",
    contatoTitulo: "Contato",
    contatoSub: "Me chama e eu respondo rápido.",
    // Modal
    modalCaseTitle: "Campanha de Performance — Funil via WhatsApp",
    modalCaseSub: "Estudo de caso (modelo) • troque imagens/dados quando quiser.",
    slide1Kicker: "Slide 1 • Visão geral",
    slide1Title: "Objetivo e contexto",
    slide1Text: "Montar um funil simples para captação de leads por WhatsApp, com oferta clara e testes rápidos de criativos.",
    slide1BoxTitle: "O que foi entregue",
    slide2Kicker: "Slide 2 • Estratégia",
    slide2Title: "Estrutura de campanha",
    slide2Text: "Separação por intenção (frio/morno/quente), com criativos diferentes por estágio e CTA direto para WhatsApp.",
    slide2BoxTitle: "Checklist da estrutura",
    slide3Kicker: "Slide 3 • Criativos",
    slide3Title: "Variações e testes",
    slide3Text: "Testes para descobrir a melhor combinação de gancho + oferta + formato.",
    slide3BoxTitle: "O que foi testado",
    slide4Kicker: "Slide 4 • Otimização",
    slide4Title: "Rotina semanal",
    slide4Text: "Rotina simples e consistente para priorizar vencedores e reduzir desperdício.",
    slide4BoxTitle: "Rotina (modelo)",
    slideCtaProject: "Quero um projeto assim",
    slideCtaClose: "Fechar",
  },
  en: {
    navSobre: "About",
    navProjetos: "Projects",
    navServicos: "Services",
    navContato: "Contact",
    badge: "Available for remote / freelance",
    title: "I'm Lucas Finder.",
    subtitle: "Paid media specialist and video editor. I help brands grow with creatives, campaigns, and short-form content (Shorts/Reels).",
    resumo: "Quick summary",
    resumo1: "🎯 Paid Traffic (Meta Ads / Google Ads)",
    resumo2: "📊 Analytics & Optimization (GA4 / metrics)",
    resumo3: "🎬 Short-form Video Editing (Premiere / AE / DaVinci)",
    resumo4: "⚡ Fast execution + visual consistency",
    sobreTitulo: "About",
    sobreTexto: "I am an independent paid media specialist and video editor. I have worked as a Mid-level Marketing Analyst with international experience (USA), combining strategy, creatives, and optimization with a strong focus on results. I prefer working with clear KPIs, constant testing, and data-driven improvements.",
    sobreAnosLabel: "years of experience",
    sobreMercadosLabel: "markets served",
    sobrePlataformasLabel: "main platforms",
    projetosTitulo: "Projects",
    projetosSub: "Click the cards to see details for each project.",
    servicosTitulo: "Services",
    servicoCta: "Get a quote",
    contatoTitulo: "Contact",
    contatoSub: "Feel free to reach out — I reply quickly.",
    // Modal
    modalCaseTitle: "Performance Campaign — WhatsApp Funnel",
    modalCaseSub: "Case study (template) • replace images/data whenever you want.",
    slide1Kicker: "Slide 1 • Overview",
    slide1Title: "Goal & context",
    slide1Text: "Set up a simple funnel to capture leads via WhatsApp, with a clear offer and rapid creative testing.",
    slide1BoxTitle: "What was delivered",
    slide2Kicker: "Slide 2 • Strategy",
    slide2Title: "Campaign structure",
    slide2Text: "Segmented by intent (cold/warm/hot), with different creatives per stage and a direct WhatsApp CTA.",
    slide2BoxTitle: "Structure checklist",
    slide3Kicker: "Slide 3 • Creatives",
    slide3Title: "Variations & tests",
    slide3Text: "Tests to find the best combination of hook + offer + format.",
    slide3BoxTitle: "What was tested",
    slide4Kicker: "Slide 4 • Optimization",
    slide4Title: "Weekly routine",
    slide4Text: "Simple, consistent routine to prioritize winners and reduce waste.",
    slide4BoxTitle: "Routine (template)",
    slideCtaProject: "I want a project like this",
    slideCtaClose: "Close",
  }
};

function getInitialLang() {
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get("lang");
  if (urlLang === "en" || urlLang === "pt") return urlLang;
  const savedLang = localStorage.getItem("lang");
  if (savedLang) return savedLang;
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith("en")) return "en";
  return "pt";
}

let currentLang = getInitialLang();

function applyTranslations(lang) {
  const t = translations[lang];

  // Nav desktop
  document.querySelector('a[href="#sobre"]').textContent = t.navSobre;
  document.querySelector('a[href="#projetos"]').textContent = t.navProjetos;
  document.querySelector('a[href="#servicos"]').textContent = t.navServicos;
  document.querySelector('a[href="#contato"]').textContent = t.navContato;

  // Nav mobile
  document.getElementById("mn-sobre").textContent    = t.navSobre;
  document.getElementById("mn-projetos").textContent = t.navProjetos;
  document.getElementById("mn-servicos").textContent = t.navServicos;
  document.getElementById("mn-contato").textContent  = t.navContato;

  // Hero
  document.querySelector(".badge").textContent    = t.badge;
  document.querySelector("h1").textContent        = t.title;
  document.querySelector(".subtitle").textContent = t.subtitle;
  document.querySelector(".hero__card h2").textContent = t.resumo;
  const listItems = document.querySelectorAll(".hero__card .list li");
  listItems[0].textContent = t.resumo1;
  listItems[1].textContent = t.resumo2;
  listItems[2].textContent = t.resumo3;
  listItems[3].textContent = t.resumo4;

  // Sobre
  document.querySelector("#sobre h2").textContent    = t.sobreTitulo;
  document.querySelector("#sobre .text").textContent = t.sobreTexto;
  document.querySelectorAll("[data-i18n='sobreAnosLabel']").forEach(el => el.textContent = t.sobreAnosLabel);
  document.querySelectorAll("[data-i18n='sobreMercadosLabel']").forEach(el => el.textContent = t.sobreMercadosLabel);
  document.querySelectorAll("[data-i18n='sobrePlataformasLabel']").forEach(el => el.textContent = t.sobrePlataformasLabel);

  // Projetos
  document.querySelector("#projetos h2").textContent    = t.projetosTitulo;
  document.querySelector("#projetos .muted").textContent = t.projetosSub;

  // Serviços
  document.querySelector("#servicos h2").textContent = t.servicosTitulo;
  document.querySelectorAll("[data-i18n='servicoCta']").forEach(el => el.textContent = t.servicoCta);

  // Contato
  document.querySelector("#contato h2").textContent    = t.contatoTitulo;
  document.querySelector("#contato .muted").textContent = t.contatoSub;

  // Modal
  const caseTitle = document.getElementById("case-title");
  if (caseTitle) caseTitle.textContent = t.modalCaseTitle;
  const caseSub = document.querySelector("#case-performance .modal__header .muted");
  if (caseSub) caseSub.textContent = t.modalCaseSub;

  const slides = document.querySelectorAll("[data-slide]");
  if (slides.length >= 4) {
    const setSlide = (slide, kicker, title, text, boxTitle) => {
      slide.querySelector(".deck__kicker").textContent = kicker;
      slide.querySelector(".deck__title").textContent  = title;
      slide.querySelector(".deck__text").textContent   = text;
      if (boxTitle) slide.querySelector(".deck__box h5").textContent = boxTitle;
    };
    setSlide(slides[0], t.slide1Kicker, t.slide1Title, t.slide1Text, t.slide1BoxTitle);
    setSlide(slides[1], t.slide2Kicker, t.slide2Title, t.slide2Text, t.slide2BoxTitle);
    setSlide(slides[2], t.slide3Kicker, t.slide3Title, t.slide3Text, t.slide3BoxTitle);
    setSlide(slides[3], t.slide4Kicker, t.slide4Title, t.slide4Text, t.slide4BoxTitle);
    const ctaProject = slides[3].querySelector(".deck__actions a");
    const ctaClose   = slides[3].querySelector(".deck__actions button");
    if (ctaProject) ctaProject.textContent = t.slideCtaProject;
    if (ctaClose)   ctaClose.textContent   = t.slideCtaClose;
  }

  langBtn.textContent = lang === "pt" ? "EN" : "PT";
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
}

applyTranslations(currentLang);

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", currentLang);
  window.history.replaceState({}, "", `${window.location.pathname}?lang=${currentLang}`);
  applyTranslations(currentLang);
});

// ===== DECK (slides dentro do modal) =====
function initDeck(modalEl) {
  const deck = modalEl.querySelector("[data-deck]");
  if (!deck || deck.__deckInit) return;
  deck.__deckInit = true;

  const track    = deck.querySelector("[data-deck-track]");
  const slides   = Array.from(deck.querySelectorAll("[data-slide]"));
  const prevBtn  = deck.querySelector("[data-deck-prev]");
  const nextBtn  = deck.querySelector("[data-deck-next]");
  const dotsWrap = deck.querySelector("[data-deck-dots]");

  let index = 0;
  dotsWrap.innerHTML = "";
  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "deck__dot" + (i === 0 ? " is-active" : "");
    b.setAttribute("aria-label", `Ir para slide ${i + 1}`);
    b.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(b);
    return b;
  });

  function update() {
    track.style.transform = `translateX(${-index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
  }
  function goTo(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    update();
  }

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  modalEl.__deckApi = {
    goTo,
    next:  () => goTo(index + 1),
    prev:  () => goTo(index - 1),
    reset: () => goTo(0)
  };
  update();
}

// ===== MODAL — listener único =====
let lastFocus = null;

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  initDeck(modal);
  if (modal.__deckApi) modal.__deckApi.reset();
  const closeBtn = modal.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open-modal]");
  if (opener) { openModal(opener.getAttribute("data-open-modal")); return; }
  const closer = e.target.closest("[data-close-modal]");
  if (closer) closeModal(closer.closest(".modal"));
});

document.addEventListener("keydown", (e) => {
  const modal = document.querySelector(".modal.is-open");
  if (!modal) return;
  if (e.key === "Escape")     closeModal(modal);
  if (e.key === "ArrowRight") modal.__deckApi?.next?.();
  if (e.key === "ArrowLeft")  modal.__deckApi?.prev?.();
});
