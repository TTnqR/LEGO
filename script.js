'use strict';

const SETS = [
  {
    id: 1,
    setNum: '76915',
    name: 'Ferrari 499P Le Mans Hypercars',
    brand: 'Ferrari',
    pieces: 292,
    year: 2023,
    emoji: '🏎️',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76915-1.jpg',
    desc: 'Ferrari\'nin Le Mans kazanan 499P Hypercar modelini LEGO tuğlalarıyla keşfedin. Gerçek yarış arabası detaylarıyla tasarlanan bu set, Ferrari kırmızısıyla parlıyor. Renkli bir arka kanata ve Ferrari logolarına sahip bu set koleksiyoncular için vazgeçilmez.'
  },
  {
    id: 2,
    setNum: '76918',
    name: 'McLaren Solus GT & McLaren F1 LM',
    brand: 'McLaren',
    pieces: 581,
    year: 2023,
    emoji: '🧡',
    color: '#ff8000',
    img: 'https://images.brickset.com/sets/images/76918-1.jpg',
    desc: 'İki ikonik McLaren modelini içeren bu özel set; fütüristik Solus GT ve efsanevi F1 LM\'i bir arada sunuyor. McLaren\'ın yarış mirasını ve geleceğini temsil eden bu çift set paketi, Speed Champions serisinin en prestijli setleri arasındadır.'
  },
  {
    id: 3,
    setNum: '76916',
    name: 'Porsche 963',
    brand: 'Porsche',
    pieces: 280,
    year: 2023,
    emoji: '🏁',
    color: '#c09300',
    img: 'https://images.brickset.com/sets/images/76916-1.jpg',
    desc: 'Porsche\'nin Le Mans\'ta yer alan 963 LMDh yarış aracını temsil eden bu LEGO seti, otantik renkleri ve detayları ile dikkat çekiyor. Porsche Penske Motorsport livery\'siyle gelen set, yarış pistinin atmosferini evinize taşıyor.'
  },
  {
    id: 4,
    setNum: '76914',
    name: 'Ferrari 812 Competizione',
    brand: 'Ferrari',
    pieces: 261,
    year: 2023,
    emoji: '🔴',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76914-1.jpg',
    desc: 'Ferrari 812 Competizione; V12 motoruyla Ferrari\'nin üst segment gran turismo anlayışını temsil ediyor. Bu LEGO seti, aracın keskin hatlarını ve ikonik kırmızısını kusursuz biçimde yansıtıyor. Sürücü figürü ve Ferrari aksesuarlarıyla komple bir deneyim sunar.'
  },
  {
    id: 5,
    setNum: '76919',
    name: 'McLaren Formula 1 Race Car',
    brand: 'McLaren',
    pieces: 245,
    year: 2023,
    emoji: '🏎️',
    color: '#ff8000',
    img: 'https://images.brickset.com/sets/images/76919-1.jpg',
    desc: '2023 McLaren F1 yarış aracını gerçeğe yakın ayrıntılarla sunan bu set, papaya turuncusu ve siyah livery\'siyle göz alıcı. Ön ve arka kanatlara, DRS sistemi detaylarına ve McLaren logolarına sahip bu set yarış tutkunlarının favorisi.'
  },
  {
    id: 6,
    setNum: '76911',
    name: 'Aston Martin Valkyrie AMR Pro ve Vantage GT3',
    brand: 'Diğer',
    pieces: 592,
    year: 2022,
    emoji: '🟢',
    color: '#006c4a',
    img: 'https://images.brickset.com/sets/images/76911-1.jpg',
    desc: 'İki Aston Martin modeli içeren bu özel set; British Racing Green livery\'siyle gelen Valkyrie AMR Pro hiperkarı ve Vantage GT3 yarış aracını bir arada sunuyor. İngiliz otomotiv mükemmeliyetinin LEGO yorumu.'
  },
  {
    id: 7,
    setNum: '76906',
    name: '1970 Ferrari 512 M',
    brand: 'Ferrari',
    pieces: 291,
    year: 2022,
    emoji: '🔴',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76906-1.jpg',
    desc: '1970 yılının ikonik Ferrari 512 M\'ini temsil eden bu klasik set, vintage yarış arabacılığının LEGO versiyonu. Le Mans\'ta kullanılan gerçek yarış livery\'siyle gelen bu set, hem koleksiyoncular hem de tarihe meraklılar için biçilmiş kaftan.'
  },
  {
    id: 8,
    setNum: '76902',
    name: 'McLaren Elva',
    brand: 'McLaren',
    pieces: 263,
    year: 2021,
    emoji: '🧡',
    color: '#ff8000',
    img: 'https://images.brickset.com/sets/images/76902-1.jpg',
    desc: 'McLaren Elva; üstü açık, son derece hafif ve sınırlı üretimli bir hiperkar. LEGO versiyonu papaya turuncusu boyasıyla bu eşsiz aracın özgün silüetini ve karakterini mükemmel biçimde aktarıyor.'
  },
  {
    id: 9,
    setNum: '76900',
    name: 'Koenigsegg Jesko',
    brand: 'Diğer',
    pieces: 280,
    year: 2021,
    emoji: '⚪',
    color: '#888888',
    img: 'https://images.brickset.com/sets/images/76900-1.jpg',
    desc: 'İsveçli süper otomobil üreticisi Koenigsegg\'in Jesko modeli, dünya hız rekoru hedefiyle tasarlanmış. LEGO Speed Champions serisine ilk kez giren Koenigsegg markası bu setle koleksiyoncuları heyecanlandırdı.'
  },
  {
    id: 10,
    setNum: '76895',
    name: 'Ferrari F8 Tributo',
    brand: 'Ferrari',
    pieces: 275,
    year: 2020,
    emoji: '🔴',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76895-1.jpg',
    desc: 'Ferrari F8 Tributo, 488 GTB\'nin yerini alan ve 710 beygirlik V8 motoruyla donatılmış üst segment bir spor araba. LEGO seti, aracın karakteristik kırmızı karoserini ve akıcı hatlarını ustalıkla yansıtıyor.'
  },
  {
    id: 11,
    setNum: '76896',
    name: 'Nissan GT-R NISMO',
    brand: 'Diğer',
    pieces: 298,
    year: 2020,
    emoji: '⬛',
    color: '#c0392b',
    img: 'https://images.brickset.com/sets/images/76896-1.jpg',
    desc: 'Godzilla lakaplı Nissan GT-R NISMO, 600 beygir güce sahip Japon süper otomobilinin LEGO versiyonu. Kırmızı şeritli koyu karoseriyle bu set seriye farklı bir Asya otomotiv perspektifi katıyor.'
  },
  {
    id: 12,
    setNum: '76897',
    name: '1985 Audi Sport quattro S1',
    brand: 'Diğer',
    pieces: 250,
    year: 2020,
    emoji: '⬜',
    color: '#888888',
    img: 'https://images.brickset.com/sets/images/76897-1.jpg',
    desc: '1985 Audi Sport quattro S1; Grup B ralli döneminin efsanevi canavarlarından biri. LEGO versiyonu, aracın akılda kalıcı beyaz-kırmızı livery\'si ve dönemin ralli arabalarına özgü tasarım unsurlarıyla ralli tarihini canlandırıyor.'
  },
  {
    id: 13,
    setNum: '76890',
    name: 'Ferrari F40 Competizione',
    brand: 'Ferrari',
    pieces: 185,
    year: 2019,
    emoji: '🔴',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76890-1.jpg',
    desc: 'Ferrari F40; üretildiği dönemde 200 mph\'i geçebilen ilk seri üretim otomobil. LEGO Speed Champions versiyonu, bu otomobilin ikonik kırmızı karoserini ve karakteristik arka spoilerini başarıyla yorumluyor.'
  },
  {
    id: 14,
    setNum: '76889',
    name: 'Lamborghini Huracán Super Trofeo EVO',
    brand: 'Lamborghini',
    pieces: 185,
    year: 2019,
    emoji: '🟡',
    color: '#c8a000',
    img: 'https://images.brickset.com/sets/images/76889-1.jpg',
    desc: 'Lamborghini Huracán Super Trofeo EVO; yalnızca yarış pistleri için tasarlanmış saf bir pist aracı. Sarı-siyah livery\'siyle dikkat çeken bu LEGO seti, Lambo\'nun keskin hatlarını ve agresif tasarımını mükemmel biçimde aktarıyor.'
  },
  {
    id: 15,
    setNum: '76887',
    name: 'Ferrari SF90 Stradale',
    brand: 'Ferrari',
    pieces: 275,
    year: 2021,
    emoji: '🔴',
    color: '#e8001d',
    img: 'https://images.brickset.com/sets/images/76887-1.jpg',
    desc: 'Ferrari SF90 Stradale, Ferrari\'nin ilk seri üretim plug-in hibrit süper otomobili. 986 beygir gücüyle dünyanın en hızlı Ferrari\'si olan bu aracın LEGO versiyonu, detaycı hibrit drivetrain görsel öğelerini de barındırıyor.'
  },
  {
    id: 16,
    setNum: '76908',
    name: 'Lamborghini Urus ST-X & Huracán Super Trofeo EVO2',
    brand: 'Lamborghini',
    pieces: 660,
    year: 2022,
    emoji: '🟡',
    color: '#c8a000',
    img: 'https://images.brickset.com/sets/images/76908-1.jpg',
    desc: 'Bu özel çift set paketinde Lamborghini\'nin güçlü SUV\'u Urus ST-X ve pist canavarı Huracán Super Trofeo EVO2 bir arada. 660 parça ile serinin en büyük set paketlerinden biri olan bu kombinasyon, Lambo tutkunu koleksiyoncular için harika bir hediye.'
  },
  {
    id: 17,
    setNum: '76921',
    name: 'Audi S1 e-tron quattro Yarış Arabası',
    brand: 'Diğer',
    pieces: 274,
    year: 2024,
    emoji: '⚫',
    color: '#555555',
    img: 'https://images.brickset.com/sets/images/76921-1.jpg',
    desc: 'Audi S1 e-tron quattro, Formula E serisindeki elektrikli yarış aracı. LEGO Speed Champions bu seti seriye dahil ederek elektrikli otomotiv dünyasına da adım atmış oluyor. Siyah-kırmızı renk şemasıyla serinin en modern örneklerinden.'
  },
  {
    id: 18,
    setNum: '76922',
    name: 'BMW M4 GT3 & BMW M Hybrid V8 Yarış Arabaları',
    brand: 'Diğer',
    pieces: 676,
    year: 2024,
    emoji: '🔵',
    color: '#0054a3',
    img: 'https://images.brickset.com/sets/images/76922-1.jpg',
    desc: 'BMW motorsport dünyasından iki ikonik model: M4 GT3 ve yeni hibrit V8 Le Mans yarış aracı. BMW\'nin geleneksel motorsport renk şeması ve M logosuyla hazırlanan bu çift set, yarış tutkunlarının en büyük favorilerinden biri olmaya aday.'
  },
  {
    id: 19,
    setNum: '76901',
    name: 'Toyota GR Supra',
    brand: 'Diğer',
    pieces: 299,
    year: 2021,
    emoji: '🟠',
    color: '#cc4400',
    img: 'https://images.brickset.com/sets/images/76901-1.jpg',
    desc: 'Toyota GR Supra, efsanevi Supra modelinin modern yorumu. Japon otomotiv kültürünün en ikonik isimlerinden biri olan Supra, LEGO Speed Champions\'da turuncu rengiyle koleksiyoncuların gözdesi oldu.'
  },
  {
    id: 20,
    setNum: '76903',
    name: 'Chevrolet Corvette C8.R & 1969 Corvette',
    brand: 'Diğer',
    pieces: 512,
    year: 2021,
    emoji: '🟡',
    color: '#c8a000',
    img: 'https://images.brickset.com/sets/images/76903-1.jpg',
    desc: 'Amerikan kas arabasının sembolü Corvette\'in iki nesli bir arada: modern C8.R yarış versiyonu ve 1969 klasiği. Sarı-siyah yarış livery\'si ve Corvette rozeti ile bu set Amerikan otomotiv tarihinin canlı bir tanığı.'
  }
];

/* STATE */
let currentFilter = 'all';
let currentSearch = '';
let activeModal = null;

/* LOADER */
function initLoader() {
  const loader = document.getElementById('loader');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 2200);
}

/* NAVBAR */
function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks   = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  function updateActiveLink() {
    const sections = ['hero', 'collection', 'about'];
    const scrollY  = window.scrollY + 120;
    let active = 'hero';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) active = id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === active));
  }
}

/* COUNTER ANIMATION */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    const start  = target > 100 ? target - 200 : 0;
    const dur    = 1800;
    const step   = 16;
    let current  = start;
    const increment = (target - start) / (dur / step);
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      el.textContent = Math.round(current);
      if (current >= target) clearInterval(timer);
    }, step);
  });
}

/* FILTER */
function getFilteredSets() {
  return SETS.filter(set => {
    const matchFilter = currentFilter === 'all' ||
      (currentFilter === 'Diğer'
        ? !['Ferrari','McLaren','Porsche','Mercedes-AMG','Lamborghini','Bugatti'].includes(set.brand)
        : set.brand === currentFilter);
    const q = currentSearch.toLowerCase();
    const matchSearch = !q ||
      set.name.toLowerCase().includes(q) ||
      set.setNum.includes(q) ||
      set.brand.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });
}

/* RENDER CARDS */
function renderCards() {
  const grid       = document.getElementById('cardsGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCnt = document.getElementById('resultsCount');
  const filtered   = getFilteredSets();

  grid.innerHTML = '';
  resultsCnt.textContent = `${filtered.length} set gösteriliyor`;

  if (filtered.length === 0) {
    emptyState.classList.add('visible');
    return;
  }
  emptyState.classList.remove('visible');

  filtered.forEach((set, idx) => {
    const card = createCard(set, idx);
    grid.appendChild(card);
  });

  observeCards();
}

function createCard(set, idx) {
  const card = document.createElement('article');
  card.className = 'set-card';
  card.dataset.brand = set.brand;
  card.dataset.id = set.id;
  card.style.animationDelay = `${idx * 60}ms`;
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${set.name} detaylarını gör`);

  const imgContent = set.img
    ? `<img class="card-img" src="${set.img}" alt="${set.name}" loading="lazy" onerror="this.parentElement.innerHTML='<span class=card-placeholder>${set.emoji}</span>'" />`
    : `<span class="card-placeholder">${set.emoji}</span>`;

  card.innerHTML = `
    <div class="card-img-wrap">
      ${imgContent}
      <span class="card-brand-badge">${set.brand}</span>
    </div>
    <div class="card-body">
      <span class="card-set-num">#${set.setNum}</span>
      <h3 class="card-name">${set.name}</h3>
      <div class="card-meta">
        <span class="card-meta-item"><span class="meta-icon">🧩</span>${set.pieces} parça</span>
        <span class="card-meta-item"><span class="meta-icon">📅</span>${set.year}</span>
      </div>
      <div class="card-explore">
        <span class="card-explore-text">İncele</span>
        <span class="card-explore-arrow">→</span>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openModal(set));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(set); });
  return card;
}

/* INTERSECTION OBSERVER */
function observeCards() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.set-card').forEach(card => io.observe(card));
}

function observeRevealElements() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('in-view'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* SEARCH */
function initSearch() {
  const input    = document.getElementById('searchInput');
  const clearBtn = document.getElementById('searchClear');

  input.addEventListener('input', () => {
    currentSearch = input.value.trim();
    clearBtn.classList.toggle('visible', currentSearch.length > 0);
    renderCards();
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    currentSearch = '';
    clearBtn.classList.remove('visible');
    input.focus();
    renderCards();
  });

  document.getElementById('resetSearch').addEventListener('click', () => {
    input.value = '';
    currentSearch = '';
    currentFilter = 'all';
    clearBtn.classList.remove('visible');
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
    renderCards();
  });
}

/* FILTERS */
function initFilters() {
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCards();
  });
}

/* MODAL */
function openModal(set) {
  activeModal = set;
  const modal = document.getElementById('modal');
  document.getElementById('modalImg').src             = set.img || '';
  document.getElementById('modalImg').alt             = set.name;
  document.getElementById('modalBrand').textContent   = set.brand;
  document.getElementById('modalSetNum').textContent  = `#${set.setNum}`;
  document.getElementById('modalYear').textContent    = set.year;
  document.getElementById('modalTitle').textContent   = set.name;
  document.getElementById('modalBrandDetail').textContent = set.brand;
  document.getElementById('modalPieces').textContent  = `${set.pieces} parça`;
  document.getElementById('modalYearDetail').textContent = set.year;
  document.getElementById('modalSetDetail').textContent  = set.setNum;
  document.getElementById('modalDesc').textContent    = set.desc;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('modalClose').focus(), 100);
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
  activeModal = null;
}

function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && activeModal) closeModal(); });
}

/* SMOOTH SCROLL */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

/* HERO COUNTERS */
function initHeroCounters() {
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateCounters(); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(document.getElementById('hero'));
}

function initAnimations() {
  observeRevealElements();
  initHeroCounters();
}

/* BOOT */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  renderCards();
  initSearch();
  initFilters();
  initModal();
  initSmoothScroll();
});