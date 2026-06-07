/* =============================================
   SUDARSHAN MOBILES — JAVASCRIPT
   ============================================= */

// ==================== PHONE DATA ====================
const phones = [
  {
    id: 1, brand: 'Samsung', name: 'Galaxy S25 Ultra', emoji: '📱',
    price: 1349999, emi: '₹56,250/mo', badge: 'Best Seller',
    specs: { Display: '6.9" QHD+ AMOLED', RAM: '12 GB', Storage: '256 GB', Camera: '200 MP', Battery: '5,000 mAh', OS: 'Android 15' },
    desc: 'The ultimate Galaxy experience with Snapdragon 8 Elite, S Pen, and AI-powered photography.'
  },
  {
    id: 2, brand: 'Samsung', name: 'Galaxy A55 5G', emoji: '📲',
    price: 349999, emi: '₹14,583/mo', badge: 'Popular',
    specs: { Display: '6.6" Super AMOLED', RAM: '8 GB', Storage: '128 GB', Camera: '50 MP', Battery: '5,000 mAh', OS: 'Android 14' },
    desc: 'Premium mid-ranger with flagship-class display and long-lasting battery.'
  },
  {
    id: 3, brand: 'Apple', name: 'iPhone 16 Pro Max', emoji: '🍎',
    price: 1599900, emi: '₹66,663/mo', badge: 'New Arrival',
    specs: { Display: '6.9" Super Retina XDR', RAM: '8 GB', Storage: '256 GB', Camera: '48 MP', Battery: '4,685 mAh', OS: 'iOS 18' },
    desc: 'Apple\'s most powerful iPhone ever with A18 Pro chip, titanium build and ProRes video.'
  },
  {
    id: 4, brand: 'Apple', name: 'iPhone 16', emoji: '📱',
    price: 799900, emi: '₹33,329/mo', badge: 'Trending',
    specs: { Display: '6.1" Super Retina XDR', RAM: '8 GB', Storage: '128 GB', Camera: '48 MP', Battery: '3,561 mAh', OS: 'iOS 18' },
    desc: 'The standard iPhone 16 — A18 chip, Camera Control button, and Action button.'
  },
  {
    id: 5, brand: 'Vivo', name: 'Vivo V40 Pro 5G', emoji: '📵',
    price: 349999, emi: '₹14,583/mo', badge: 'Hot Deal',
    specs: { Display: '6.78" AMOLED 120Hz', RAM: '12 GB', Storage: '256 GB', Camera: '50 MP', Battery: '5,500 mAh', OS: 'FunTouch 14' },
    desc: 'Stunning Zeiss camera system and fast 80W FlashCharge in a slim premium design.'
  },
  {
    id: 6, brand: 'Vivo', name: 'Vivo Y300 5G', emoji: '📱',
    price: 199999, emi: '₹8,333/mo', badge: 'Budget Pick',
    specs: { Display: '6.67" AMOLED', RAM: '8 GB', Storage: '128 GB', Camera: '50 MP', Battery: '5,000 mAh', OS: 'FunTouch 14' },
    desc: 'Affordable 5G phone with AMOLED display and reliable Snapdragon performance.'
  },
  {
    id: 7, brand: 'Oppo', name: 'Oppo Find X8 Pro', emoji: '🔲',
    price: 799900, emi: '₹33,329/mo', badge: 'Premium',
    specs: { Display: '6.82" LTPO AMOLED', RAM: '16 GB', Storage: '512 GB', Camera: '50 MP', Battery: '5,910 mAh', OS: 'ColorOS 15' },
    desc: 'Hasselblad-tuned cameras, ultra-fast 80W charging and elegant premium build.'
  },
  {
    id: 8, brand: 'Oppo', name: 'Oppo Reno 12 5G', emoji: '📱',
    price: 299999, emi: '₹12,500/mo', badge: 'Trending',
    specs: { Display: '6.7" AMOLED 120Hz', RAM: '8 GB', Storage: '256 GB', Camera: '50 MP', Battery: '5,000 mAh', OS: 'ColorOS 14' },
    desc: 'Slim design with AI-powered portrait shots and ultra-smooth display experience.'
  },
  {
    id: 9, brand: 'Redmi', name: 'Redmi Note 14 Pro+ 5G', emoji: '🔴',
    price: 279999, emi: '₹11,666/mo', badge: 'Best Value',
    specs: { Display: '6.67" AMOLED 120Hz', RAM: '12 GB', Storage: '256 GB', Camera: '200 MP', Battery: '5,110 mAh', OS: 'MIUI 15' },
    desc: 'Flagship-grade 200 MP camera and MediaTek Dimensity 9300 at an unbeatable price.'
  },
  {
    id: 10, brand: 'Redmi', name: 'Redmi 14C', emoji: '📱',
    price: 99999, emi: '₹4,166/mo', badge: 'Budget King',
    specs: { Display: '6.88" HD+', RAM: '4 GB', Storage: '128 GB', Camera: '50 MP', Battery: '5,160 mAh', OS: 'MIUI 14' },
    desc: 'Massive display and long battery life at an ultra-affordable price. Perfect first smartphone.'
  },
  {
    id: 11, brand: 'Xiaomi', name: 'Xiaomi 14 Ultra', emoji: '🟠',
    price: 999999, emi: '₹41,666/mo', badge: 'Flagship',
    specs: { Display: '6.73" LTPO AMOLED', RAM: '16 GB', Storage: '512 GB', Camera: '50 MP', Battery: '5,300 mAh', OS: 'HyperOS' },
    desc: 'Leica-tuned quad camera system and Snapdragon 8 Gen 3 in a stunning titanium frame.'
  },
  {
    id: 12, brand: 'Xiaomi', name: 'Xiaomi Redmi 13C', emoji: '📱',
    price: 89999, emi: '₹3,750/mo', badge: 'Great Value',
    specs: { Display: '6.74" HD+ 90Hz', RAM: '6 GB', Storage: '128 GB', Camera: '50 MP', Battery: '5,000 mAh', OS: 'MIUI 14' },
    desc: 'The best budget phone from Xiaomi with smooth 90Hz display and solid performance.'
  }
];

// Format price in Indian rupees
function formatPrice(paise) {
  const rupees = paise / 100;
  if (rupees >= 100000) {
    return '₹' + (rupees / 100000).toFixed(2) + ' L';
  }
  return '₹' + rupees.toLocaleString('en-IN');
}

// ==================== RENDER PHONES ====================
function renderPhones(filter = 'all') {
  const grid = document.getElementById('phonesGrid');
  const filtered = filter === 'all' ? phones : phones.filter(p => p.brand === filter);

  grid.innerHTML = filtered.map((p, i) => `
    <div class="phone-card reveal" id="phone-card-${p.id}" style="transition-delay: ${(i % 4) * 0.08}s" onclick="openModal(${p.id})">
      <div class="phone-card-img">
        ${p.emoji}
        <span class="phone-badge-tag">${p.badge}</span>
      </div>
      <div class="phone-card-body">
        <div class="phone-card-brand">${p.brand}</div>
        <div class="phone-card-name">${p.name}</div>
        <div class="phone-card-specs">
          <span class="spec-chip">${p.specs.RAM} RAM</span>
          <span class="spec-chip">${p.specs.Storage}</span>
          <span class="spec-chip">${p.specs.Camera}</span>
          <span class="spec-chip">${p.specs.Battery}</span>
        </div>
        <div class="phone-card-footer">
          <div>
            <div class="phone-price">${formatPrice(p.price)}</div>
            <div class="phone-emi">EMI from ${p.emi}</div>
          </div>
          <button class="btn-card" onclick="event.stopPropagation();openModal(${p.id})">View</button>
        </div>
      </div>
    </div>
  `).join('');

  // Trigger reveal animation
  setTimeout(() => {
    document.querySelectorAll('.phone-card.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
}

// ==================== FILTER ====================
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPhones(btn.dataset.filter);
  });
});

// ==================== MODAL ====================
function openModal(id) {
  const p = phones.find(ph => ph.id === id);
  if (!p) return;

  const specsHtml = Object.entries(p.specs).map(([k, v]) => `
    <div class="modal-spec-row">
      <span class="modal-spec-key">${k}</span>
      <span class="modal-spec-val">${v}</span>
    </div>
  `).join('');

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-phone-icon">${p.emoji}</div>
    <div class="modal-brand">${p.brand}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-price-row">
      <div class="modal-price">${formatPrice(p.price)}</div>
      <span class="modal-emi-tag">EMI: ${p.emi}</span>
    </div>
    <div class="modal-specs">${specsHtml}</div>
    <p class="modal-desc">${p.desc}</p>
  `;

  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ==================== NAVBAR SCROLL ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  // Active nav link tracking
  const sections = ['home', 'brands', 'phones', 'offers', 'contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });

  // Scroll to top button
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

// ==================== HAMBURGER ====================
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ==================== SCROLL TO TOP ====================
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== PARTICLES ====================
function createParticles() {
  const container = document.getElementById('particles');
  const count = 20;
  const colors = ['rgba(99,102,241,0.6)', 'rgba(167,139,250,0.5)', 'rgba(6,182,212,0.4)', 'rgba(255,255,255,0.2)'];
  
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${Math.random() * 6 + 5}s;
      --delay: ${Math.random() * 4}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;
    container.appendChild(p);
  }
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = Math.floor(current).toLocaleString('en-IN');
    }, 25);
  });
}

// ==================== SCROLL REVEAL ====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Add reveal class to sections
function addRevealClasses() {
  document.querySelectorAll('.brand-card, .offer-card, .why-card, .contact-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });
}

// ==================== HERO COUNTER START ====================
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
heroObserver.observe(document.querySelector('.hero-stats'));

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderPhones();
  addRevealClasses();
  setTimeout(observeReveal, 100);
});
