const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const topbar = document.getElementById('topbar');
const scrollProgress = document.getElementById('scroll-progress');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const translations = {
  en: {
    navFeatures: 'Features <span>↗</span>',
    heroEyebrow: 'FOUR ADVENTURES · A NEW WAY TO PLAY',
    heroTitle: 'THE JOURNEY<br><em>GOES ON.</em>',
    heroLede: 'The worlds of Xenoblade come to PC. Lose yourself in them all over again, with more control over how you play.',
    explorePorts: 'Explore the ports',
    seeFeatures: 'See the features',
    fourGames: '4 GAMES',
    sagaOnPc: 'THE SAGA ON PC',
    scrollExplore: 'SCROLL TO EXPLORE',
    clickZoom: 'Click to expand ⤢',
    langModTag: '✦ LANGUAGE MOD INCLUDED',
    downloadLinux: 'Download for Linux',
    downloadWindows: 'Download for Windows',
    latestRelease: 'Latest release',
    comingSoon: 'Coming soon',
    xc1Eyebrow: 'DEFINITIVE EDITION',
    xc1Title: 'A WORLD<br><em>AWAKENS.</em>',
    xc1Copy: 'Upon the bodies of two titans lies a world waiting to be explored. Wield the Monado and rediscover where the adventure began.',
    xc1Details: '<div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>PORT FEATURES</h3></div><ul><li>4K at 60 FPS</li><li>NVIDIA DLSS 4 and AMD FSR 3.1</li><li>Smooth gameplay, without stutter</li><li>In-game options menu</li><li>Choose your in-game language</li><li>Save manager: back up, restore, and import</li><li>Mod manager</li><li>Easy installer with a desktop shortcut</li><li>Automatic updates</li><li>Requires your own copy of the game</li></ul>',
    definitiveEdition: 'DEFINITIVE EDITION',
    xcxTitle: 'A PLANET<br><em>WITHOUT BORDERS.</em>',
    xcxCopy: 'Humanity, survival, and exploration on Mira. Leave New Los Angeles behind and find your place on a vast, untamed planet.',
    xcxDetails: '<div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>PORT FEATURES</h3></div><ul><li>4K at 60 FPS</li><li>NVIDIA DLSS 4 and AMD FSR 3.1</li><li>Smooth gameplay, without stutter</li><li>In-game options menu</li><li>Bust size editor, as in the original game</li><li>Included mods: “Uncensored” and “Ultra Censored”</li><li>Save manager: back up, restore, and import</li><li>Mod manager</li><li>Easy installer with a desktop shortcut</li><li>Automatic updates</li><li>Requires your own copy of the game</li></ul>',
    xcxGalleryOne: 'OUTFIT OPTIONS',
    xcxGalleryTwo: 'BUST SIZE EDIT OPTIONS',
    xcxGalleryOneAlt: 'Xenoblade X outfit options: Normal, Ultra Censored Mod, and Uncensored',
    xcxGalleryTwoAlt: 'Xenoblade X bust size edit options',
    xc2Eyebrow: 'AN ADVENTURE AMONG TITANS',
    xc2Title: 'THE SKY<br><em>IS THE LIMIT.</em>',
    xc2Copy: 'Sail the Cloud Sea with Rex and Pyra. Every Titan holds a story, and every horizon calls you onward.',
    xc2Details: '<div class="lang-mod-spotlight"><div class="spotlight-top"><span class="spotlight-badge"><span class="badge-diamond" aria-hidden="true"></span>INCLUDED LANGUAGE MOD</span><span class="spotlight-meta">LATAM SPANISH · ORIGINAL JP NAMES</span></div><h4 class="spotlight-title">Latin American Spanish Retranslation</h4><p class="spotlight-desc">Built right into the installer’s Mod Manager: a full Latin American Spanish retranslation closer to the original Japanese script, restoring original character, Blade, and Titan names.</p><div class="subpanels-grid"><div class="name-map"><h4><span class="badge-diamond" aria-hidden="true"></span>ORIGINAL NAMES IN THE MOD</h4><table><thead><tr><th>Official</th><th>In the mod</th></tr></thead><tbody><tr><td>Pyra / Mythra</td><td>Homura / Hikari</td></tr><tr><td>Jin / Malos / Amalthus</td><td>Shin / Metsu / Marubeni</td></tr><tr><td>Mòrag / Brighid / Pandoria</td><td>Meleph / Kagutsuchi / Saika</td></tr><tr><td>Dromarch / Poppi / Azurda</td><td>Byakko / Hana / Seiryu</td></tr><tr><td>Alrest / Torna / Elysium</td><td>Alst / Iira / Eden</td></tr><tr><td>Mor Ardain / Gormott / Uraya / Indol</td><td>Superbia / Gula / Invidia / Acedia</td></tr></tbody></table></div><div class="dialogue-examples"><h4><span class="badge-diamond" aria-hidden="true"></span>DIALOGUE EXAMPLES</h4><blockquote>“Shin-sama! Someday, you have to teach me how to cook!”</blockquote><blockquote>“Rescue Nia and Byakko from the Divine Beast battleship.”</blockquote><blockquote>“Hana’s technique is starting to look great, meh!”</blockquote></div></div></div><div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>PORT FEATURES</h3></div><ul><li class="is-featured">Included language mod: Latin American Spanish retranslation with original Japanese names, closer to the Japanese version</li><li>4K at 60 FPS</li><li>NVIDIA DLSS 4 and AMD FSR 3.1</li><li>Smooth gameplay, without stutter</li><li>In-game options menu</li><li>Save editor: currency, Core Crystals, and Overdrive Protocols</li><li>Save manager: back up, restore, and import</li><li>Mod manager</li><li>Easy installer with a desktop shortcut</li><li>Automatic updates</li><li>Requires your own copy of the game</li></ul>',
    xc3Eyebrow: 'THE FATE OF AIONIOS',
    xc3Title: 'THE FUTURE<br><em>IS IN YOUR HANDS.</em>',
    xc3Copy: 'Six lives, two nations, and a future waiting to be changed. Bring your team together and challenge the endless now.',
    xc3Details: '<div class="lang-mod-spotlight"><div class="spotlight-top"><span class="spotlight-badge"><span class="badge-diamond" aria-hidden="true"></span>INCLUDED LANGUAGE MOD</span><span class="spotlight-meta">UNBURGER ES · 67,307 STRINGS</span></div><h4 class="spotlight-title">Spanish Retranslation (Unburger ES)</h4><p class="spotlight-desc">Included and auto-built in the installer: a complete Spanish retranslation of 67,307 strings based on the faithful Unburger script, restoring original Japanese character names and terminology across the main game and DLC.</p><div class="subpanels-grid"><div class="name-map"><h4><span class="badge-diamond" aria-hidden="true"></span>ORIGINAL NAMES &amp; TERMS IN THE MOD</h4><table><thead><tr><th>Official</th><th>In the mod</th></tr></thead><tbody><tr><td>Glimmer / Shimmer</td><td>Kagiroi / Kaguya</td></tr><tr><td>Cammuravi / Teach / Isurd</td><td>Kamunabi / Shidou / Isurugi</td></tr><tr><td>Juniper / Fiona / Valdi / Segiri</td><td>Yuzuriha / Mashiro / Rudi / Nagiri</td></tr><tr><td>Ferronis / Flame Clock</td><td>Iron Giant God / Fire Clock of Life</td></tr><tr><td>Homecoming / Six Houses</td><td>Coming-of-Age Ceremony / Six Clans</td></tr></tbody></table></div><div class="dialogue-examples"><h4><span class="badge-diamond" aria-hidden="true"></span>DIALOGUE EXAMPLES</h4><blockquote>“Ese Dios Gigante de Hierro es bastante viejo, ¿no?”</blockquote><blockquote>“Un Dios Gigante de Hierro... ¿lo fabricaban en Origen?”</blockquote><blockquote>“Libres del Reloj de Fuego de la Vida.”</blockquote></div></div></div><div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>PORT FEATURES</h3></div><ul><li class="is-featured">Included language mod: full Spanish retranslation (Unburger ES, 67,307 strings) faithful to the original Japanese terminology</li><li>4K at 60 FPS</li><li>NVIDIA DLSS 4 and AMD FSR 3.1</li><li>Smooth gameplay, without stutter</li><li>Expansion Pass and Future Redeemed included</li><li>In-game options menu</li><li>Save manager: back up, restore, and import</li><li>Mod manager</li><li>Easy installer with a desktop shortcut</li><li>Automatic updates</li><li>Requires your own copy of the game</li></ul>',
    discoverFeatures: 'Discover the features',
    featuresEyebrow: 'YOUR GAME, YOUR WAY',
    featuresTitle: 'BUILT FOR<br><em>THE NEXT PLAYTHROUGH.</em>',
    featuresIntro: 'A desktop experience made to be part of every adventure.',
    featureResolution: '4K resolution and smooth gameplay at 60 frames per second.',
    featureSystems: 'Choose your system. Your adventures are ready for desktop.',
    featureSaves: 'SAVE MANAGER',
    featureSavesCopy: 'Organize, back up, and restore your saves with ease.',
    featureMods: 'MOD MANAGER',
    featureModsCopy: 'Manage your mods and customize your experience in one place.',
    footerLine: 'FOUR WORLDS. INFINITE WAYS TO EXPLORE.',
    backToTop: 'Back to top',
    fanProject: 'A fan project, made for fans',
    homeLink: 'HOME ↑'
  },
  es: {
    navFeatures: 'Características <span>↗</span>',
    heroEyebrow: 'CUATRO AVENTURAS · UNA NUEVA FORMA DE JUGAR',
    heroTitle: 'EL VIAJE<br><em>NO TERMINA.</em>',
    heroLede: 'Los mundos de Xenoblade llegan a PC. Vuelve a perderte en ellos, ahora con más control sobre cómo jugarlos.',
    explorePorts: 'Explorar los ports',
    seeFeatures: 'Ver características',
    fourGames: '4 JUEGOS',
    sagaOnPc: 'LA SAGA EN PC',
    scrollExplore: 'DESLIZA PARA EXPLORAR',
    clickZoom: 'Clic para ampliar ⤢',
    langModTag: '✦ MOD DE IDIOMA INCLUIDO',
    downloadLinux: 'Descargar para Linux',
    downloadWindows: 'Descargar para Windows',
    latestRelease: 'Última versión',
    comingSoon: 'Próximamente',
    xc1Eyebrow: 'DEFINITIVE EDITION',
    xc1Title: 'UN MUNDO<br><em>POR DESPERTAR.</em>',
    xc1Copy: 'Sobre el cuerpo de dos titanes yace un mundo que nunca deja de crecer. Empuña la Monado y vuelve a descubrir el origen de la aventura.',
    xc1Details: '<div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>CARACTERÍSTICAS DEL PORT</h3></div><ul><li>4K a 60 FPS</li><li>DLSS 4 (NVIDIA) y FSR 3.1 (AMD)</li><li>Juego fluido, sin tirones</li><li>Menú de opciones dentro del juego</li><li>Elegís el idioma del juego</li><li>Gestor de partidas: copias de seguridad, restaurar e importar</li><li>Gestor de mods</li><li>Instalador fácil, con acceso directo en el escritorio</li><li>Se actualiza solo</li><li>Necesitás tu propia copia del juego</li></ul>',
    definitiveEdition: 'DEFINITIVE EDITION',
    xcxTitle: 'UN PLANETA<br><em>SIN FRONTERAS.</em>',
    xcxCopy: 'Humanidad, supervivencia y exploración en Mira. Sal de Nueva Los Ángeles y encuentra tu lugar en un planeta inmenso.',
    xcxDetails: '<div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>CARACTERÍSTICAS DEL PORT</h3></div><ul><li>4K a 60 FPS</li><li>DLSS 4 (NVIDIA) y FSR 3.1 (AMD)</li><li>Juego fluido, sin tirones</li><li>Menú de opciones dentro del juego</li><li>Editor de busto, como en el juego original</li><li>Mods incluidos: “Sin Censura” y “Ultra Censurada”</li><li>Gestor de partidas: copias de seguridad, restaurar e importar</li><li>Gestor de mods</li><li>Instalador fácil, con acceso directo en el escritorio</li><li>Se actualiza solo</li><li>Necesitás tu propia copia del juego</li></ul>',
    xcxGalleryOne: 'OPCIONES DE VESTUARIO',
    xcxGalleryTwo: 'OPCIONES DE TAMAÑO DEL BUSTO',
    xcxGalleryOneAlt: 'Opciones de vestuario de Xenoblade X: normal, mod ultra censurado y sin censura',
    xcxGalleryTwoAlt: 'Opciones de edición del tamaño del busto en Xenoblade X',
    xc2Eyebrow: 'UNA AVENTURA ENTRE TITANES',
    xc2Title: 'EL CIELO<br><em>ES EL LÍMITE.</em>',
    xc2Copy: 'Surca el mar de nubes junto a Rex y Pyra. Cada Titán guarda una historia, y cada horizonte invita a seguir adelante.',
    xc2Details: '<div class="lang-mod-spotlight"><div class="spotlight-top"><span class="spotlight-badge"><span class="badge-diamond" aria-hidden="true"></span>MOD DE IDIOMA INCLUIDO</span><span class="spotlight-meta">ESPAÑOL LATINO · NOMBRES JAPONESES</span></div><h4 class="spotlight-title">Retraducción al Español Latino</h4><p class="spotlight-desc">Integrado directo en el Gestor de Mods del instalador: retraducción completa al español latino más fiel al guion japonés original, conservando los nombres originales de personajes, Blades y Titanes.</p><div class="subpanels-grid"><div class="name-map"><h4><span class="badge-diamond" aria-hidden="true"></span>NOMBRES OFICIALES Y DEL MOD</h4><table><thead><tr><th>Oficial</th><th>En el mod</th></tr></thead><tbody><tr><td>Pyra / Mythra</td><td>Homura / Hikari</td></tr><tr><td>Jin / Malos / Amalthus</td><td>Shin / Metsu / Marubeni</td></tr><tr><td>Mòrag / Brighid / Pandoria</td><td>Meleph / Kagutsuchi / Saika</td></tr><tr><td>Dromarch / Poppi / Azurda</td><td>Byakko / Hana / Seiryu</td></tr><tr><td>Alrest / Torna / Elíseo</td><td>Alst / Iira / Edén</td></tr><tr><td>Mor Ardain / Gormott / Uraya / Indol</td><td>Superbia / Gula / Invidia / Acedia</td></tr></tbody></table></div><div class="dialogue-examples"><h4><span class="badge-diamond" aria-hidden="true"></span>EJEMPLOS DE DIÁLOGO</h4><blockquote>“¡Shin-sama! ¡Algún día tiene que enseñarme a cocinar!”</blockquote><blockquote>“Rescata a Nia y a Byakko del acorazado Bestia Divina.”</blockquote><blockquote>“La técnica de Hana está empezando a verse genial, mo.”</blockquote></div></div></div><div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>CARACTERÍSTICAS DEL PORT</h3></div><ul><li class="is-featured">Mod de idioma incluido: retraducción al español latino con los nombres japoneses originales (Homura, Hikari, Shin, Metsu…), más parecida a la versión japonesa</li><li>4K a 60 FPS</li><li>DLSS 4 (NVIDIA) y FSR 3.1 (AMD)</li><li>Juego fluido, sin tirones</li><li>Menú de opciones dentro del juego</li><li>Editor de partidas: dinero, Cristales Núcleo y protocolos de Overdrive</li><li>Gestor de partidas: copias de seguridad, restaurar e importar</li><li>Gestor de mods</li><li>Instalador fácil, con acceso directo en el escritorio</li><li>Se actualiza solo</li><li>Necesitás tu propia copia del juego</li></ul>',
    xc3Eyebrow: 'EL DESTINO DE AIONIOS',
    xc3Title: 'EL FUTURO<br><em>ESTÁ EN TUS MANOS.</em>',
    xc3Copy: 'Seis vidas, dos naciones y un futuro por cambiar. Reúne a tu equipo y desafía el ciclo de Aionios.',
    xc3Details: '<div class="lang-mod-spotlight"><div class="spotlight-top"><span class="spotlight-badge"><span class="badge-diamond" aria-hidden="true"></span>MOD DE IDIOMA INCLUIDO</span><span class="spotlight-meta">UNBURGER ES · 67.307 CADENAS</span></div><h4 class="spotlight-title">Retraducción al Español (Unburger ES)</h4><p class="spotlight-desc">Incluido y listo para activar desde el instalador: retraducción completa al español de 67.307 cadenas basada en Unburger, respetando los nombres de personajes y la terminología japonesa original en el juego base y sus DLC.</p><div class="subpanels-grid"><div class="name-map"><h4><span class="badge-diamond" aria-hidden="true"></span>NOMBRES Y TÉRMINOS EN EL MOD</h4><table><thead><tr><th>Oficial</th><th>En el mod</th></tr></thead><tbody><tr><td>Glimmer / Shimmer</td><td>Kagiroi / Kaguya</td></tr><tr><td>Cammuravi / Teach / Isurd</td><td>Kamunabi / Shidou / Isurugi</td></tr><tr><td>Juniper / Fiona / Valdi / Segiri</td><td>Yuzuriha / Mashiro / Rudi / Nagiri</td></tr><tr><td>Ferronis / Reloj de Llamas</td><td>Dios Gigante de Hierro / Reloj de Fuego de la Vida</td></tr><tr><td>Ceremonia del Regreso / Seis Casas</td><td>Ceremonia de Mayoría de Edad / Seis Clanes</td></tr></tbody></table></div><div class="dialogue-examples"><h4><span class="badge-diamond" aria-hidden="true"></span>EJEMPLOS DE DIÁLOGO</h4><blockquote>“Ese Dios Gigante de Hierro es bastante viejo, ¿no?”</blockquote><blockquote>“Un Dios Gigante de Hierro... ¿lo fabricaban en Origen?”</blockquote><blockquote>“Libres del Reloj de Fuego de la Vida.”</blockquote></div></div></div><div class="details-head"><span class="badge-diamond" aria-hidden="true"></span><h3>CARACTERÍSTICAS DEL PORT</h3></div><ul><li class="is-featured">Mod de idioma incluido: retraducción completa al español (Unburger ES, 67.307 cadenas), fiel a la terminología japonesa original</li><li>4K a 60 FPS</li><li>DLSS 4 (NVIDIA) y FSR 3.1 (AMD)</li><li>Juego fluido, sin tirones</li><li>Incluye el Pase de Expansión y <em>Future Redeemed</em></li><li>Menú de opciones dentro del juego</li><li>Gestor de partidas: copias de seguridad, restaurar e importar</li><li>Gestor de mods</li><li>Instalador fácil, con acceso directo en el escritorio</li><li>Se actualiza solo</li><li>Necesitás tu propia copia del juego</li></ul>',
    discoverFeatures: 'Descubre las características',
    featuresEyebrow: 'TU JUEGO, A TU MANERA',
    featuresTitle: 'HECHOS PARA<br><em>VOLVER A JUGAR.</em>',
    featuresIntro: 'Una experiencia de escritorio pensada para acompañar cada aventura.',
    featureResolution: 'Resolución 4K y una experiencia fluida a 60 cuadros por segundo.',
    featureSystems: 'Elige tu sistema. Tus aventuras están listas para escritorio.',
    featureSaves: 'GESTOR DE PARTIDAS',
    featureSavesCopy: 'Organiza, respalda y recupera tus partidas con comodidad.',
    featureMods: 'GESTOR DE MODS',
    featureModsCopy: 'Administra tus mods y configura tu experiencia desde un mismo lugar.',
    footerLine: 'CUATRO MUNDOS. INFINITAS FORMAS DE RECORRERLOS.',
    backToTop: 'Volver arriba',
    fanProject: 'Un proyecto de fans para fans',
    homeLink: 'INICIO ↑'
  }
};

function setLanguage(language) {
  const copy = translations[language];
  if (!copy) return;
  document.documentElement.lang = language;
  document.title = language === 'es'
    ? 'Xenoblade PC Ports — El viaje continúa'
    : 'Xenoblade PC Ports — The journey goes on';
  document.querySelector('meta[name="description"]').content = language === 'es'
    ? 'Ports para PC de Xenoblade Chronicles: 4K, 60 FPS, Linux y Windows, con gestores de mods y partidas.'
    : 'Xenoblade Chronicles PC ports: 4K, 60 FPS, Linux and Windows, with save and mod managers.';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (element.dataset.releaseLabel) return;
    if (copy[key] !== undefined) {
      element.innerHTML = copy[key];
    }
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (copy[key] !== undefined) {
      element.alt = copy[key];
    }
  });
  document.querySelectorAll('[data-en-src]').forEach((image) => {
    image.src = language === 'es' ? image.dataset.esSrc : image.dataset.enSrc;
  });
  document.querySelectorAll('.lang-button').forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  menuButton.setAttribute('aria-label', language === 'es' ? 'Abrir menú' : 'Open menu');
  nav.setAttribute('aria-label', language === 'es' ? 'Navegación principal' : 'Main navigation');
  document.querySelector('.language-switch').setAttribute('aria-label', language === 'es' ? 'Idioma' : 'Language');
}

document.querySelectorAll('.lang-button').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

/* ---- Scroll progress bar & topbar elevation ---- */
function updateScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
  if (scrollProgress) {
    scrollProgress.style.width = `${progress}%`;
  }
  if (topbar) {
    topbar.classList.toggle('is-scrolled', scrollTop > 28);
  }
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

/* ---- Active section & dynamic installer theme sync ---- */
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    const theme = entry.target.dataset.theme || 'home';
    document.body.dataset.activeTheme = theme;
    navLinks.forEach((link) => {
      link.classList.toggle('is-current', link.hash === `#${id}`);
    });
  });
}, { rootMargin: '-32% 0px -52% 0px' });

sections.forEach((section) => activeSectionObserver.observe(section));

/* ---- Smooth Scroll Reveal Observer ---- */
const revealElements = [...document.querySelectorAll('.reveal')];
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

/* ---- Interactive Hero Slideshow ---- */
const heroSlides = [...document.querySelectorAll('.hero-slider img')];
const heroDots = [...document.querySelectorAll('.hero-slide-indicators .slide-dot')];
const slideCounter = document.getElementById('hero-slide-counter');
const SLIDE_INTERVAL_MS = 5500;
let currentHeroSlide = 0;
let slideTimer = null;

function showHeroSlide(index) {
  const nextIndex = ((index % heroSlides.length) + heroSlides.length) % heroSlides.length;
  heroSlides[currentHeroSlide].classList.remove('is-active');
  heroDots[currentHeroSlide].classList.remove('is-active');
  heroDots[currentHeroSlide].setAttribute('aria-selected', 'false');

  currentHeroSlide = nextIndex;
  heroSlides[currentHeroSlide].classList.add('is-active');
  // Restart progress bar animation cleanly
  const activeDot = heroDots[currentHeroSlide];
  activeDot.classList.remove('is-active');
  void activeDot.offsetWidth;
  activeDot.classList.add('is-active');
  activeDot.setAttribute('aria-selected', 'true');

  if (slideCounter) {
    slideCounter.textContent = `${String(currentHeroSlide + 1).padStart(2, '0')} / ${String(heroSlides.length).padStart(2, '0')}`;
  }
}

function resetSlideTimer() {
  if (slideTimer) window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => {
    showHeroSlide(currentHeroSlide + 1);
  }, SLIDE_INTERVAL_MS);
}

heroDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.dataset.slide);
    showHeroSlide(idx);
    resetSlideTimer();
  });
});

resetSlideTimer();

/* ---- Uncropped Full-Resolution Lightbox for XCX Gallery ---- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-cap');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(card) {
  const img = card.querySelector('img');
  const titleEl = card.querySelector('.cap-title span');
  if (!img) return;
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  lightboxCap.textContent = titleEl ? titleEl.textContent : img.alt;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.xcx-gallery-card').forEach((card) => {
  card.addEventListener('click', () => openLightbox(card));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(card);
    }
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
    closeLightbox();
  }
});

/* ---- Dynamic GitHub Latest Release Resolver (Linux & Windows) ---- */
document.querySelectorAll('.dl-btn.is-soon').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (btn.classList.contains('is-soon')) e.preventDefault();
  });
});

function pickAsset(assets, platform) {
  if (!Array.isArray(assets)) return null;
  const list = assets.filter((a) => a && a.browser_download_url && !/\.sha256$|\.sig$|\.asc$/i.test(a.name));
  if (platform === 'linux') {
    return (
      list.find((a) => /\.AppImage$/i.test(a.name)) ||
      list.find((a) => /linux.*\.(tar\.gz|tar\.xz|zip|sh)$/i.test(a.name)) ||
      list.find((a) => /\.(tar\.gz|tar\.xz|sh)$/i.test(a.name)) ||
      null
    );
  }
  if (platform === 'windows') {
    return (
      list.find((a) => /\.(exe|msi)$/i.test(a.name)) ||
      list.find((a) => /(win|windows).*\.zip$/i.test(a.name)) ||
      null
    );
  }
  return null;
}

async function hydrateReleaseDownloads() {
  const groups = [...document.querySelectorAll('.download-actions[data-repo]')];
  await Promise.all(groups.map(async (group) => {
    const repo = group.dataset.repo;
    const linuxBtn = group.querySelector('[data-platform="linux"]');
    const winBtn = group.querySelector('[data-platform="windows"]');
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const release = await res.json();
      const tag = release.tag_name || '';
      const linuxAsset = pickAsset(release.assets, 'linux');
      const winAsset = pickAsset(release.assets, 'windows');

      if (linuxBtn) {
        if (linuxAsset) {
          linuxBtn.href = linuxAsset.browser_download_url;
          linuxBtn.setAttribute('download', linuxAsset.name);
        } else if (release.html_url) {
          linuxBtn.href = release.html_url;
        }
        const meta = linuxBtn.querySelector('[data-release-meta]');
        if (meta && tag) {
          const ext = linuxAsset && /\.AppImage$/i.test(linuxAsset.name) ? ' · AppImage' : '';
          meta.textContent = `${tag}${ext}`;
          meta.dataset.releaseLabel = '1';
        }
      }

      if (winBtn) {
        if (winAsset) {
          winBtn.href = winAsset.browser_download_url;
          winBtn.setAttribute('download', winAsset.name);
        } else if (release.html_url) {
          winBtn.href = release.html_url;
        }
        winBtn.setAttribute('target', '_blank');
        winBtn.setAttribute('rel', 'noopener noreferrer');
        winBtn.classList.remove('is-soon');
        winBtn.removeAttribute('aria-disabled');
        const meta = winBtn.querySelector('[data-release-meta]');
        if (meta && tag) {
          const ext = winAsset && /\.exe$/i.test(winAsset.name)
            ? ' · .exe'
            : winAsset && /\.msi$/i.test(winAsset.name)
              ? ' · .msi'
              : winAsset && /\.zip$/i.test(winAsset.name)
                ? ' · .zip'
                : '';
          meta.textContent = `${tag}${ext}`;
          meta.dataset.releaseLabel = '1';
        }
      }
    } catch {
      // Fallback href already points to /releases/latest on GitHub.
    }
  }));
}

setLanguage('es');
hydrateReleaseDownloads();
