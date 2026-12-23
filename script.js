const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (finePointer && !reducedMotion) {
  const heroArt = document.querySelector('.hero-art');
  heroArt?.addEventListener('pointermove', (event) => {
    const bounds = heroArt.getBoundingClientRect();
    heroArt.style.setProperty('--mx', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    heroArt.style.setProperty('--my', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  });

  document.querySelectorAll('.portfolio-art').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const rotateX = ((event.clientY - bounds.top) / bounds.height - .5) * -4;
      const rotateY = ((event.clientX - bounds.left) / bounds.width - .5) * 4;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

const updateScrollProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.style.setProperty('--scroll-progress', maxScroll > 0 ? window.scrollY / maxScroll : 0);
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

const translations = {
  en: {
    '.skip-link': 'Skip to content',
    '.topline > span:first-child': 'Print · Apparel · DTF · 3D Printing · Signage · Vinyl',
    '.topline-status': ' Open for new projects',
    '.main-nav a[href="#inicio"]': 'Home',
    '.main-nav a[href="#servicos"]': 'Services',
    '.main-nav a[href="#trabalhos"]': 'Work',
    '.main-nav a[href="#loja"]': 'Shop',
    '.main-nav a[href="#sobre"]': 'About us',
    '.main-nav a[href="#orcamento"]': 'Contact',
    '.nav-cta': 'Request a quote <span>↗</span>',
    '.hero-copy .eyebrow': '<span></span> Ragnar Industries · Creative studio',
    '#hero-title': 'From idea to<br /><em>print.</em><br />No limits.',
    '.hero-lede': 'A modern print studio for brands, businesses and people. We create custom apparel, DTF printing, 3D printing, signage and branded goods with identity.',
    '.hero-actions .button-gold': 'Explore services <span>↗</span>',
    '.hero-actions .button-outline': 'Request a quote',
    '.hero-footnote': '<span>01 — Think</span><span>02 — Create</span><span>03 — Produce</span>',
    '.ticker-track': '<span>Custom apparel</span><b>✦</b><span>Advertising & signage</span><b>✦</b><span>3D printing</span><b>✦</b><span>Stationery</span><b>✦</b><span>Branded goods</span><b>✦</b><span>Custom apparel</span><b>✦</b><span>Advertising & signage</span>',
    '.services .eyebrow': '<span></span> Print solutions',
    '#services-title': 'A complete print studio.<br /><em>A world of possibilities.</em>',
    '.section-intro': 'From apparel to visual communication, we develop custom solutions that give your brand visibility and turn ideas into products.',
    '.service-card:nth-child(1) h3': 'Custom apparel',
    '.service-card:nth-child(1) p': 'T-shirts, polos, sweatshirts, hoodies, uniforms and branded collections.',
    '.service-card:nth-child(1) a': 'View apparel <span>↗</span>',
    '.service-card:nth-child(2) h3': '3D printing',
    '.service-card:nth-child(2) p': 'Functional parts, prototypes, decoration, accessories and made-to-measure projects.',
    '.service-card:nth-child(2) a': 'Request a quote <span>↗</span>',
    '.service-card:nth-child(3) h3': 'Banners & signage',
    '.service-card:nth-child(3) p': 'Banners, vinyl, boards, windows, roll-ups and communication for your space.',
    '.service-card:nth-child(3) a': 'Explore solutions <span>↗</span>',
    '.service-card:nth-child(4) h3': 'Stationery & small formats',
    '.service-card:nth-child(4) p': 'Business cards, flyers, catalogues, stickers and packaging.',
    '.service-card:nth-child(4) a': 'Create stationery <span>↗</span>',
    '.config-copy .eyebrow': '<span></span> Personalisation studio',
    '#config-title': 'See your idea<br /><em>take shape.</em>',
    '.config-copy > p:not(.eyebrow)': 'Choose a product, adjust the artwork scale and imagine the result. This preview is illustrative — the final proof is always approved before production.',
    '.config-note p': 'No final artwork? Select that option in your quote request and our team will help prepare the file.',
    '.config-controls .control-group:nth-child(1) label': 'Choose a product',
    '.config-controls .control-group:nth-child(2) label': 'Garment colour',
    '.config-controls .control-group:nth-child(3) label': 'Artwork colour',
    '.config-controls .control-group:nth-child(4) label': 'Artwork size <output id="size-value">Medium</output>',
    '.config-controls .control-group:nth-child(5) label': 'Upload an example',
    '.upload-note': 'You can upload a reference image.',
    '.product-choice[data-product="shirt"]': 'T-shirt',
    '.product-choice[data-product="sweatshirt"]': 'Sweatshirt',
    '.product-choice[data-product="mug"]': 'Mug',
    '.full-width': 'Request this proposal <span>↗</span>',
    '.preview-caption span:first-child': 'Illustrative mock-up',
    '.portfolio-heading .eyebrow': '<span></span> Selected work',
    '#portfolio-title': 'Made to be<br /><em>seen.</em>',
    '.store .eyebrow': '<span></span> Ragnar shop',
    '#store-title': 'Ready-to-wear<br /><em>pieces.</em>',
    '.store .section-intro': 'Choose a piece, check the details and send your order. The catalogue is managed from the admin panel.',
    '.text-link': 'Start a project <span>↗</span>',
    '.portfolio-item:nth-child(1) .portfolio-meta span': 'Visual identity',
    '.portfolio-item:nth-child(2) .portfolio-meta span': 'Apparel',
    '.portfolio-item:nth-child(3) .portfolio-meta span': 'Packaging',
    '.portfolio-item:nth-child(4) .portfolio-meta span': 'Graphic t-shirt',
    '.portfolio-item:nth-child(5) .portfolio-meta span': 'Mação collection',
    '.portfolio-item:nth-child(6) .portfolio-meta span': 'Christmas edition',
    '.about-statement .eyebrow': '<span></span> Our process',
    '#about-title': 'Creative thinking.<br /><em>Precise production.</em>',
    '.about-content > p': 'We are a print production studio that likes to go beyond “looks good”. Every project starts with a conversation, moves through honest material choices and ends as an object that deserves to exist.',
    '.about-list div:nth-child(1) b': 'Listen',
    '.about-list div:nth-child(1) small': 'Understand what the brand needs.',
    '.about-list div:nth-child(2) b': 'Design',
    '.about-list div:nth-child(2) small': 'Turn intention into form.',
    '.about-list div:nth-child(3) b': 'Produce',
    '.about-list div:nth-child(3) small': 'Make it happen with precision.',
    '.quote-heading .eyebrow': '<span></span> Let’s create',
    '#quote-title': 'Tell us<br /><em>your idea.</em>',
    '.quote-heading > p:last-child': 'The more context you share, the better we can guide materials, finishes and deadlines.',
    '.form-row:nth-child(1) label:nth-child(1)': 'Name <input name="name" required placeholder="Your name" />',
    '.form-row:nth-child(1) label:nth-child(2)': 'Company <input name="company" placeholder="Company name" />',
    '.form-row:nth-child(2) label:nth-child(1)': 'Email <input type="email" name="email" required placeholder="name@company.com" />',
    '.form-row:nth-child(2) label:nth-child(2)': 'Phone <input type="tel" name="phone" placeholder="+44 000 000 000" />',
    '.quote-form > label:nth-child(3)': 'What would you like to produce? <select name="service" required><option value="">Select an option</option><option>Custom apparel / DTF</option><option>3D printing</option><option>Banners and signage</option><option>Stationery and small formats</option><option>Branded goods</option><option>I’m not sure — I need guidance</option></select>',
    '.quote-form > label:nth-child(4)': 'Tell us about the project <textarea name="message" rows="4" placeholder="Product, quantity, dimensions, deadline and anything you already know..."></textarea>',
    '.check-row span': 'I need help creating or preparing the artwork.',
    '.submit-button': 'Open WhatsApp with request <span>↗</span>',
    '.footer-top p': 'From idea to print.<br />No limits.',
    '.footer-top .button': 'Back to top ↑',
    '.footer-bottom span:nth-child(2)': 'Apparel · Printing · Advertising',
    '.floating-whatsapp': '<span>↗</span> WhatsApp'
  },
  es: {
    '.skip-link': 'Saltar al contenido',
    '.topline > span:first-child': 'Impresión · Ropa · DTF · Impresión 3D · Rótulos · Vinilo',
    '.topline-status': ' Abierto a nuevos proyectos',
    '.main-nav a[href="#inicio"]': 'Inicio',
    '.main-nav a[href="#servicos"]': 'Servicios',
    '.main-nav a[href="#trabalhos"]': 'Trabajos',
    '.main-nav a[href="#loja"]': 'Tienda',
    '.main-nav a[href="#sobre"]': 'Sobre nosotros',
    '.main-nav a[href="#orcamento"]': 'Contacto',
    '.nav-cta': 'Pedir presupuesto <span>↗</span>',
    '.hero-copy .eyebrow': '<span></span> Ragnar Industries · Estudio creativo',
    '#hero-title': 'De la idea a la<br /><em>impresión.</em><br />Sin límites.',
    '.hero-lede': 'Un estudio de impresión moderno para marcas, empresas y personas. Creamos ropa personalizada, impresión DTF, impresión 3D, rótulos y regalos de marca con identidad.',
    '.hero-actions .button-gold': 'Explorar servicios <span>↗</span>',
    '.hero-actions .button-outline': 'Pedir presupuesto',
    '.hero-footnote': '<span>01 — Pensar</span><span>02 — Crear</span><span>03 — Producir</span>',
    '.ticker-track': '<span>Ropa personalizada</span><b>✦</b><span>Publicidad y rótulos</span><b>✦</b><span>Impresión 3D</span><b>✦</b><span>Papelería</span><b>✦</b><span>Regalos corporativos</span><b>✦</b><span>Ropa personalizada</span><b>✦</b><span>Publicidad y rótulos</span>',
    '.services .eyebrow': '<span></span> Soluciones de impresión',
    '#services-title': 'Un estudio de impresión completo.<br /><em>Un mundo de posibilidades.</em>',
    '.section-intro': 'Desde la ropa hasta la comunicación visual, desarrollamos soluciones personalizadas para dar visibilidad a tu marca y convertir ideas en productos.',
    '.service-card:nth-child(1) h3': 'Ropa personalizada',
    '.service-card:nth-child(1) p': 'Camisetas, polos, sudaderas, uniformes y colecciones de marca.',
    '.service-card:nth-child(1) a': 'Ver ropa <span>↗</span>',
    '.service-card:nth-child(2) h3': 'Impresión 3D',
    '.service-card:nth-child(2) p': 'Piezas funcionales, prototipos, decoración, accesorios y proyectos a medida.',
    '.service-card:nth-child(2) a': 'Pedir presupuesto <span>↗</span>',
    '.service-card:nth-child(3) h3': 'Lonas y rótulos',
    '.service-card:nth-child(3) p': 'Lonas, vinilo, placas, escaparates, roll-ups y comunicación para espacios.',
    '.service-card:nth-child(3) a': 'Explorar soluciones <span>↗</span>',
    '.service-card:nth-child(4) h3': 'Papelería y formatos pequeños',
    '.service-card:nth-child(4) p': 'Tarjetas de visita, flyers, catálogos, pegatinas y embalajes.',
    '.service-card:nth-child(4) a': 'Crear papelería <span>↗</span>',
    '.config-copy .eyebrow': '<span></span> Estudio de personalización',
    '#config-title': 'Mira cómo tu idea<br /><em>cobra forma.</em>',
    '.config-copy > p:not(.eyebrow)': 'Elige un producto, ajusta la escala del diseño e imagina el resultado. La vista previa es ilustrativa; la prueba final se aprueba antes de producir.',
    '.config-note p': '¿No tienes el diseño final? Indícalo en tu solicitud y nuestro equipo te ayudará a preparar el archivo.',
    '.config-controls .control-group:nth-child(1) label': 'Elige un producto',
    '.config-controls .control-group:nth-child(2) label': 'Color de la prenda',
    '.config-controls .control-group:nth-child(3) label': 'Color del diseño',
    '.config-controls .control-group:nth-child(4) label': 'Tamaño del diseño <output id="size-value">Medio</output>',
    '.config-controls .control-group:nth-child(5) label': 'Enviar un ejemplo',
    '.upload-note': 'Puedes enviar una imagen de referencia.',
    '.product-choice[data-product="shirt"]': 'Camiseta',
    '.product-choice[data-product="sweatshirt"]': 'Sudadera',
    '.product-choice[data-product="mug"]': 'Taza',
    '.product-choice[data-product="mug"]': 'Taza',
    '.full-width': 'Pedir esta propuesta <span>↗</span>',
    '.preview-caption span:first-child': 'Mock-up ilustrativo',
    '.portfolio-heading .eyebrow': '<span></span> Trabajos seleccionados',
    '#portfolio-title': 'Hecho para ser<br /><em>visto.</em>',
    '.store .eyebrow': '<span></span> Tienda Ragnar',
    '#store-title': 'Piezas listas<br /><em>para vestir.</em>',
    '.store .section-intro': 'Elige una pieza, consulta los detalles y envía tu pedido. El catálogo se gestiona desde el panel de administración.',
    '.text-link': 'Empezar un proyecto <span>↗</span>',
    '.portfolio-item:nth-child(1) .portfolio-meta span': 'Identidad visual',
    '.portfolio-item:nth-child(2) .portfolio-meta span': 'Ropa',
    '.portfolio-item:nth-child(3) .portfolio-meta span': 'Embalaje',
    '.portfolio-item:nth-child(4) .portfolio-meta span': 'Camiseta gráfica',
    '.portfolio-item:nth-child(5) .portfolio-meta span': 'Colección Mação',
    '.portfolio-item:nth-child(6) .portfolio-meta span': 'Edición navideña',
    '.about-statement .eyebrow': '<span></span> Nuestro proceso',
    '#about-title': 'Pensamiento creativo.<br /><em>Producción precisa.</em>',
    '.about-content > p': 'Somos un estudio de producción gráfica que va más allá de que algo “quede bonito”. Cada proyecto empieza con una conversación, continúa con elecciones honestas de materiales y termina en un objeto que merece existir.',
    '.about-list div:nth-child(1) b': 'Escuchar',
    '.about-list div:nth-child(1) small': 'Entender lo que necesita la marca.',
    '.about-list div:nth-child(2) b': 'Diseñar',
    '.about-list div:nth-child(2) small': 'Convertir la intención en forma.',
    '.about-list div:nth-child(3) b': 'Producir',
    '.about-list div:nth-child(3) small': 'Hacerlo realidad con precisión.',
    '.quote-heading .eyebrow': '<span></span> Vamos a crear',
    '#quote-title': 'Cuéntanos<br /><em>tu idea.</em>',
    '.quote-heading > p:last-child': 'Cuanto más contexto compartas, mejor podremos orientarte sobre materiales, acabados y plazos.',
    '.form-row:nth-child(1) label:nth-child(1)': 'Nombre <input name="name" required placeholder="Tu nombre" />',
    '.form-row:nth-child(1) label:nth-child(2)': 'Empresa <input name="company" placeholder="Nombre de la empresa" />',
    '.form-row:nth-child(2) label:nth-child(1)': 'E-mail <input type="email" name="email" required placeholder="nombre@empresa.com" />',
    '.form-row:nth-child(2) label:nth-child(2)': 'Teléfono <input type="tel" name="phone" placeholder="+34 000 000 000" />',
    '.quote-form > label:nth-child(3)': '¿Qué quieres producir? <select name="service" required><option value="">Selecciona una opción</option><option>Ropa personalizada / DTF</option><option>Impresión 3D</option><option>Lonas y rótulos</option><option>Papelería y formatos pequeños</option><option>Regalos de marca</option><option>No estoy seguro — necesito orientación</option></select>',
    '.quote-form > label:nth-child(4)': 'Cuéntanos sobre el proyecto <textarea name="message" rows="4" placeholder="Producto, cantidad, medidas, plazo y todo lo que ya sepas..."></textarea>',
    '.check-row span': 'Necesito ayuda para crear o preparar el diseño.',
    '.submit-button': 'Abrir WhatsApp con la solicitud <span>↗</span>',
    '.footer-top p': 'De la idea a la impresión.<br />Sin límites.',
    '.footer-top .button': 'Volver arriba ↑',
    '.footer-bottom span:nth-child(2)': 'Ropa · Impresión · Publicidad',
    '.floating-whatsapp': '<span>↗</span> WhatsApp'
  }
};

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => { node.innerHTML = value; });
}

// Keep the original PT-PT markup so the switch works in both directions.
// Previously only the English strings were defined, so clicking PT left the
// already translated English content on screen.
const portugueseMarkup = new Map();
let currentLanguage = 'pt-PT';
Object.values(translations).forEach((language) => {
  Object.keys(language).forEach((selector) => {
    if (!portugueseMarkup.has(selector)) {
      portugueseMarkup.set(selector, [...document.querySelectorAll(selector)].map((node) => node.innerHTML));
    }
  });
});

function setLanguage(language) {
  const selectedLanguage = ['en', 'es'].includes(language) ? language : 'pt-PT';
  const isEnglish = selectedLanguage === 'en';
  const isSpanish = selectedLanguage === 'es';
  currentLanguage = selectedLanguage;
  document.documentElement.lang = isEnglish ? 'en' : isSpanish ? 'es' : 'pt-PT';
  document.title = isEnglish ? 'Ragnar Industries — From idea to print' : isSpanish ? 'Ragnar Industries — De la idea a la impresión' : 'Ragnar Industries — Da ideia à impressão';
  document.querySelector('meta[name="description"]')?.setAttribute('content', isEnglish
    ? 'Ragnar Industries — creative print studio for apparel, DTF, 3D printing and custom advertising.'
    : isSpanish
      ? 'Ragnar Industries — estudio creativo de impresión, ropa, DTF, impresión 3D y publicidad personalizada.'
      : 'Ragnar Industries — estúdio criativo de impressão, têxtil, DTF e publicidade personalizada.');
  const languageMarkup = isEnglish || isSpanish ? translations[selectedLanguage] : portugueseMarkup;
  const applyMarkup = (value, selector) => {
    if (Array.isArray(value)) {
      document.querySelectorAll(selector).forEach((node, index) => { node.innerHTML = value[index] ?? value[0] ?? ''; });
    } else setText(selector, value);
  };
  if (languageMarkup instanceof Map) languageMarkup.forEach(applyMarkup);
  else Object.entries(languageMarkup).forEach(([selector, value]) => applyMarkup(value, selector));
  document.querySelectorAll('.language-button').forEach((button) => {
    const active = button.dataset.language === selectedLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', String(active));
  });
  const colourNames = selectedLanguage === 'en'
    ? ['Black', 'White', 'Red', 'Gold']
    : selectedLanguage === 'es'
      ? ['Negro', 'Blanco', 'Rojo', 'Dorado']
      : ['Preto', 'Branco', 'Vermelho', 'Dourado'];
  document.querySelectorAll('.garment-swatch').forEach((button, index) => button.setAttribute('aria-label', colourNames[index]));
  const artworkNames = selectedLanguage === 'en'
    ? ['Gold', 'Warm white', 'Red']
    : selectedLanguage === 'es'
      ? ['Dorado', 'Blanco cálido', 'Rojo']
      : ['Dourado', 'Branco quente', 'Vermelho'];
  document.querySelectorAll('.art-swatch').forEach((button, index) => button.setAttribute('aria-label', artworkNames[index]));
  localStorage.setItem('ragnar-language', selectedLanguage);
  renderStore();
}

// Delegation keeps the switch working on desktop and after the mobile menu
// changes visibility or is rebuilt by the browser.
document.addEventListener('click', (event) => {
  const button = event.target.closest('.language-button');
  if (!button) return;
  event.preventDefault();
  setLanguage(button.dataset.language);
});

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const savedLanguage = localStorage.getItem('ragnar-language');
if (requestedLanguage || savedLanguage === 'en' || savedLanguage === 'es') setLanguage(requestedLanguage || savedLanguage);

function renderStore() {
  const grid = document.querySelector('#store-grid');
  if (!grid || !window.RagnarStore) return;
  const { products, formatPrice } = window.RagnarStore;
  const visible = window.RagnarStore.getStore().products.filter((product) => product.active);
  const orderLabel = currentLanguage === 'en' ? 'Order ↗' : currentLanguage === 'es' ? 'Pedir ↗' : 'Encomendar ↗';
  const availableLabel = currentLanguage === 'en' ? 'available' : currentLanguage === 'es' ? 'disponibles' : 'disponíveis';
  const soldOutLabel = currentLanguage === 'en' ? 'Out of stock' : currentLanguage === 'es' ? 'Agotado' : 'Esgotado';
  const emptyLabel = currentLanguage === 'en' ? 'The shop is preparing new arrivals. Check back soon.' : currentLanguage === 'es' ? 'La tienda está preparando novedades. Vuelve pronto.' : 'A loja está a preparar novidades. Volte em breve.';
  const orderMessage = currentLanguage === 'en' ? 'Hello Ragnar, I would like to order: ' : currentLanguage === 'es' ? 'Hola Ragnar, me gustaría pedir: ' : 'Olá Ragnar, gostaria de encomendar: ';
  const categoryLabel = (category) => {
    if (currentLanguage === 'en') return category === 'Vestuário' ? 'Apparel' : category === 'Edição especial' ? 'Special edition' : category;
    if (currentLanguage === 'es') return category === 'Vestuário' ? 'Ropa' : category === 'Edição especial' ? 'Edición especial' : category;
    return category;
  };
  grid.innerHTML = visible.length ? visible.map((product) => `<article class="store-card"><div class="store-card-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div><div class="store-card-body"><h3>${product.name}</h3><p>${categoryLabel(product.category)} · ${product.stock > 0 ? `${product.stock} ${availableLabel}` : soldOutLabel}</p><div class="store-price"><span>${formatPrice(product.price)}</span><a class="button button-gold store-order" data-product-id="${product.id}" href="https://wa.me/351932937103?text=${encodeURIComponent(`${orderMessage}${product.name}`)}" target="_blank" rel="noopener">${orderLabel}</a></div></div></article>`).join('') : `<div class="store-empty">${emptyLabel}</div>`;
}
renderStore();
window.addEventListener('ragnar-store-updated', renderStore);
document.addEventListener('click', (event) => {
  const button = event.target.closest('.store-order');
  if (!button || !window.RagnarStore) return;
  const currentStore = window.RagnarStore.getStore();
  const product = currentStore.products.find((item) => item.id === button.dataset.productId);
  if (!product) return;
  currentStore.orders.unshift({ id: `RNG-${Date.now().toString().slice(-6)}`, customer: 'Pedido via loja', email: '', items: [{ productId: product.id, name: product.name, quantity: 1 }], total: product.price, status: 'Novo', createdAt: new Date().toISOString() });
  window.RagnarStore.saveStore(currentStore);
});

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  });
});

const preview = document.querySelector('#product-preview');
const previewProduct = document.querySelector('#preview-product');
const artSize = document.querySelector('#art-size');
const sizeValue = document.querySelector('#size-value');

let selectedProduct = 'shirt';
let selectedGarmentColor = '#171716';
let referenceFileName = '';
const productLabels = { shirt: { 'pt-PT': 'T-SHIRT', en: 'T-SHIRT', es: 'CAMISETA' }, sweatshirt: { 'pt-PT': 'SWEATSHIRT', en: 'SWEATSHIRT', es: 'SUDADERA' }, mug: { 'pt-PT': 'CANECA', en: 'MUG', es: 'TAZA' } };

function updateProductPreview() {
  if (!preview) return;
  if (selectedProduct === 'mug') {
    preview.className = 'product-preview preview-mug';
    preview.innerHTML = '<div class="preview-print">R<span>G</span></div>';
  } else {
    preview.className = `product-preview preview-shirt ${selectedProduct === 'sweatshirt' ? 'preview-sweatshirt' : ''}`;
    preview.innerHTML = '<div class="preview-shirt-sleeve preview-sleeve-left"></div><div class="preview-shirt-sleeve preview-sleeve-right"></div><div class="preview-shirt-body"><div class="preview-neck"></div><div class="preview-print">R<span>G</span></div></div>';
  }
  previewProduct.textContent = productLabels[selectedProduct][currentLanguage] || productLabels[selectedProduct]['pt-PT'];
  preview.style.setProperty('--art-scale', artSize?.value || 1);
  preview.style.setProperty('--print-color', document.querySelector('.art-swatch.selected')?.dataset.color || '#d8ad5b');
  preview.style.setProperty('--garment-color', selectedGarmentColor);
}

document.querySelectorAll('.product-choice').forEach((choice) => choice.addEventListener('click', () => {
  document.querySelectorAll('.product-choice').forEach((button) => button.classList.remove('selected'));
  choice.classList.add('selected'); selectedProduct = choice.dataset.product; updateProductPreview();
}));
document.querySelectorAll('.art-swatch').forEach((swatch) => swatch.addEventListener('click', () => {
  document.querySelectorAll('.art-swatch').forEach((button) => button.classList.remove('selected'));
  swatch.classList.add('selected'); preview?.style.setProperty('--print-color', swatch.dataset.color);
}));
document.querySelectorAll('.garment-swatch').forEach((swatch) => swatch.addEventListener('click', () => {
  document.querySelectorAll('.garment-swatch').forEach((button) => button.classList.remove('selected'));
  swatch.classList.add('selected'); selectedGarmentColor = swatch.dataset.garmentColor; preview?.style.setProperty('--garment-color', selectedGarmentColor);
}));

artSize?.addEventListener('input', (event) => {
  const value = Number(event.target.value);
  preview.style.setProperty('--art-scale', value);
  sizeValue.textContent = value < .9 ? 'Pequeno' : value > 1.1 ? 'Grande' : 'Médio';
});

const referenceArt = document.querySelector('#reference-art');
const referencePreview = document.querySelector('#reference-preview');
referenceArt?.addEventListener('change', () => {
  const file = referenceArt.files?.[0];
  if (!file) return;
  referenceFileName = file.name;
  const reader = new FileReader();
  reader.addEventListener('load', () => { referencePreview.src = reader.result; referencePreview.hidden = false; });
  reader.readAsDataURL(file);
  document.querySelector('#upload-note').textContent = currentLanguage === 'en' ? `Reference loaded: ${file.name}` : currentLanguage === 'es' ? `Referencia cargada: ${file.name}` : `Exemplo carregado: ${file.name}`;
});
updateProductPreview();

const quoteForm = document.querySelector('#quote-form');
const formStatus = document.querySelector('#form-status');
quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!quoteForm.reportValidity()) return;
  const data = new FormData(quoteForm);
  const english = document.documentElement.lang === 'en';
  const spanish = document.documentElement.lang === 'es';
  const message = english
    ? `Hello Ragnar Industries, I would like a quote.\n\nName: ${data.get('name')}\nCompany: ${data.get('company') || '-'}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || '-'}\nService: ${data.get('service')}\nArtwork support: ${data.get('art-help') ? 'Yes' : 'No'}\nDetails: ${data.get('message') || '-'}`
    : spanish
      ? `Hola Ragnar Industries, me gustaría pedir un presupuesto.\n\nNombre: ${data.get('name')}\nEmpresa: ${data.get('company') || '-'}\nE-mail: ${data.get('email')}\nTeléfono: ${data.get('phone') || '-'}\nServicio: ${data.get('service')}\nAyuda con el diseño: ${data.get('art-help') ? 'Sí' : 'No'}\nDetalles: ${data.get('message') || '-'}`
      : `Olá Ragnar Industries, gostaria de pedir um orçamento.\n\nNome: ${data.get('name')}\nEmpresa: ${data.get('company') || '-'}\nE-mail: ${data.get('email')}\nTelefone: ${data.get('phone') || '-'}\nServiço: ${data.get('service')}\nAjuda com arte: ${data.get('art-help') ? 'Sim' : 'Não'}\nDetalhes: ${data.get('message') || '-'}${referenceFileName ? `\nFicheiro de referência: ${referenceFileName}` : ''}`;
  const whatsappUrl = `https://wa.me/351932937103?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener');
  formStatus.textContent = english
    ? 'WhatsApp opened with the summary. Review it and send the message when ready.'
    : spanish
      ? 'WhatsApp se abrió con el resumen. Revísalo y envía el mensaje cuando estés listo.'
      : 'O WhatsApp foi aberto com o resumo. Reveja e envie a mensagem quando estiver pronto.';
});

const revealItems = document.querySelectorAll('.service-card, .portfolio-item, .about-list div');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealItems.forEach((item) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(18px)';
    item.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(item);
  });
}

