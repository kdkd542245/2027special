/* =========================================================
   KRISHNANAND & DOLLY — MOBILE-FIRST NEW YEAR 2027 JS
   Password: DOLLYMYJAAN • Smooth Mobile Touch • 12 AM Vault
   ========================================================= */

const SECRET_PASSWORD = 'DOLLYMYJAAN';

// ---------- CUSTOM LUXURY SVGs (PIG + 5 FAVORITE FOODS) ----------
const SVGS = {
  pig: (size = 64) => `
    <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 30 L44 12 L60 22 L76 12 L82 30 Z" fill="url(#goldGrad)" stroke="#FFF5C2" stroke-width="2"/>
      <circle cx="44" cy="11" r="3" fill="#FFD700"/>
      <circle cx="60" cy="10" r="3.5" fill="#FFF2A6"/>
      <circle cx="76" cy="11" r="3" fill="#FFD700"/>
      <ellipse cx="32" cy="40" rx="13" ry="15" transform="rotate(-25 32 40)" fill="#FFADC2" stroke="#D4AF37" stroke-width="2.5"/>
      <ellipse cx="88" cy="40" rx="13" ry="15" transform="rotate(25 88 40)" fill="#FFADC2" stroke="#D4AF37" stroke-width="2.5"/>
      <ellipse cx="33" cy="41" rx="7" ry="9" transform="rotate(-25 33 41)" fill="#F27D9D"/>
      <ellipse cx="87" cy="41" rx="7" ry="9" transform="rotate(25 87 41)" fill="#F27D9D"/>
      <circle cx="60" cy="68" r="38" fill="#FFC2D1" stroke="#D4AF37" stroke-width="3"/>
      <ellipse cx="36" cy="74" rx="7" ry="4.5" fill="#FF85A2" opacity="0.65"/>
      <ellipse cx="84" cy="74" rx="7" ry="4.5" fill="#FF85A2" opacity="0.65"/>
      <circle cx="45" cy="58" r="5" fill="#181216"/>
      <circle cx="75" cy="58" r="5" fill="#181216"/>
      <circle cx="43.5" cy="56.5" r="1.8" fill="#FFFFFF"/>
      <circle cx="73.5" cy="56.5" r="1.8" fill="#FFFFFF"/>
      <ellipse cx="60" cy="74" rx="16" ry="11.5" fill="#FF94B2" stroke="#D4AF37" stroke-width="2"/>
      <ellipse cx="54" cy="74" rx="3" ry="4.5" fill="#6E263B"/>
      <ellipse cx="66" cy="74" rx="3" ry="4.5" fill="#6E263B"/>
      <path d="M51 89 Q60 96 69 89" stroke="#6E263B" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <defs>
        <linearGradient id="goldGrad" x1="38" y1="12" x2="82" y2="30" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFF2A6"/>
          <stop offset="0.5" stop-color="#FFD700"/>
          <stop offset="1" stop-color="#B8860B"/>
        </linearGradient>
      </defs>
    </svg>
  `,
  momos: (size = 54) => `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="38" ry="10" fill="#1B1A22" stroke="#D4AF37" stroke-width="2.5"/>
      <path d="M22 70 C22 44, 38 28, 50 24 C62 28, 78 44, 78 70 C78 76, 22 76, 22 70 Z" fill="#FFF8E7" stroke="#D4AF37" stroke-width="2.5"/>
      <path d="M50 25 C46 38, 43 48, 38 56" stroke="#D9C5A0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M50 25 C54 38, 57 48, 62 56" stroke="#D9C5A0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M50 25 L50 58" stroke="#D9C5A0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="50" cy="24" r="5" fill="#F5E6C8" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="75" cy="70" r="10" fill="#D93829" stroke="#FFD700" stroke-width="2"/>
    </svg>
  `,
  golgappa: (size = 54) => `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="54" r="32" fill="#E3A449" stroke="#FFD700" stroke-width="2.8"/>
      <ellipse cx="50" cy="46" rx="18" ry="12" fill="#2E7D32" stroke="#F4D06F" stroke-width="2"/>
      <circle cx="44" cy="45" r="3.5" fill="#E8D2A6"/>
      <circle cx="55" cy="47" r="3" fill="#E8D2A6"/>
      <path d="M62 32 C72 24, 78 30, 70 39 C65 42, 60 37, 62 32 Z" fill="#4CAF50" stroke="#FFD700" stroke-width="1.5"/>
    </svg>
  `,
  kajukatli: (size = 54) => `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,14 86,50 50,86 14,50" fill="#F7F2E2" stroke="#FFD700" stroke-width="3"/>
      <polygon points="50,22 77,50 50,77 23,50" fill="#EAEAF2" opacity="0.85"/>
      <path d="M50 34 L53 45 L64 48 L53 51 L50 62 L47 51 L36 48 L47 45 Z" fill="#FFD700"/>
    </svg>
  `,
  gobhi: (size = 54) => `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 62 C14 78, 32 88, 48 80 Z" fill="#3B8C46" stroke="#D4AF37" stroke-width="2"/>
      <path d="M78 62 C86 78, 68 88, 52 80 Z" fill="#3B8C46" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="36" cy="52" r="16" fill="#FAF5E6" stroke="#D4AF37" stroke-width="2.2"/>
      <circle cx="64" cy="52" r="16" fill="#FAF5E6" stroke="#D4AF37" stroke-width="2.2"/>
      <circle cx="50" cy="38" r="18" fill="#FFFDF5" stroke="#D4AF37" stroke-width="2.2"/>
      <circle cx="50" cy="58" r="17" fill="#FFFBF0" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="44" cy="52" r="2.2" fill="#2A241E"/>
      <circle cx="56" cy="52" r="2.2" fill="#2A241E"/>
      <path d="M46 58 Q50 62 54 58" stroke="#2A241E" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>
  `,
  soyabean: (size = 54) => `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 54 H82 C80 76, 66 84, 50 84 C34 84, 20 76, 18 54 Z" fill="#181620" stroke="#FFD700" stroke-width="2.8"/>
      <ellipse cx="36" cy="50" rx="11" ry="8" fill="#D9A05B" stroke="#F5E6A3" stroke-width="1.8"/>
      <ellipse cx="52" cy="44" rx="12" ry="9" fill="#E3AE6B" stroke="#F5E6A3" stroke-width="1.8"/>
      <ellipse cx="66" cy="50" rx="11" ry="8" fill="#C98D47" stroke="#F5E6A3" stroke-width="1.8"/>
      <ellipse cx="48" cy="54" rx="10" ry="7" fill="#D49A52" stroke="#F5E6A3" stroke-width="1.6"/>
    </svg>
  `
};

document.getElementById('introPigSvg').innerHTML = SVGS.pig(86);
document.getElementById('heroPigSvg').innerHTML = SVGS.pig(150);
document.getElementById('footerPigSvg').innerHTML = SVGS.pig(56);

// ---------- PASSWORD LOCK HANDLER ----------
const lockOverlay = document.getElementById('lockOverlay');
const lockCard = document.querySelector('.lock-card');
const mainContent = document.getElementById('mainContent');
const bottomNav = document.getElementById('bottomNav');
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('passwordInput');
const passwordError = document.getElementById('passwordError');
const togglePassBtn = document.getElementById('togglePassBtn');

togglePassBtn.addEventListener('click', () => {
  const isPass = passwordInput.type === 'password';
  passwordInput.type = isPass ? 'text' : 'password';
  togglePassBtn.textContent = isPass ? '🙈' : '👁️';
});

passwordForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const entered = passwordInput.value.trim().toUpperCase();
  if (entered === SECRET_PASSWORD) {
    passwordInput.blur(); // Close mobile keyboard cleanly
    passwordError.textContent = '';
    lockOverlay.classList.add('fade-out');
    mainContent.classList.remove('hidden-main');
    bottomNav.classList.remove('hidden-nav');
    startFloating();
    launchRandomFireworks(5);
    toggleMusic(true);
    setTimeout(initScratchCard, 120);
    showToast('Welcome Meri Jaan Dolly! Happy New Year 2027 🐷💛');
  } else {
    passwordError.textContent = 'Galat password! Sirf Dolly ke liye hai 💛';
    lockCard.classList.remove('shake');
    void lockCard.offsetWidth;
    lockCard.classList.add('shake');
  }
});

// ---------- CRAVINGS & PERSONAL ITEMS ----------
const CRAVINGS = [
  {
    key: 'pig',
    title: 'Royal Piggy 👑',
    sub: 'Hamara Sabse Pyara Personal Naam',
    secret: 'Duniya kuch bhi bole, mere liye meri sabse cute "Piggy" sirf Dolly hai! Happy New Year 2027 🐷💛',
    featured: true
  },
  {
    key: 'momos',
    title: 'Momos',
    sub: 'Extra Teekhi Chutney',
    secret: '2027 promise: Jab bolo tab garma-garam Momos party pakki! 🥟✨'
  },
  {
    key: 'golgappa',
    title: 'Golgappa',
    sub: 'Teekha + Meetha Pani',
    secret: 'Golgappa competition mein hamesha tum hi jeetogi, meri Piggy! 😋'
  },
  {
    key: 'kajukatli',
    title: 'Kaju Katli',
    sub: 'Royal Sweet Vibe',
    secret: 'Kaju Katli se bhi zyada sweet tumhari smile hai Dolly! 💎💛'
  },
  {
    key: 'gobhi',
    title: 'Gobhi',
    sub: 'Cute Inside Joke',
    secret: 'Gobhi bhi hamari love story ka VIP member hai! 🥦✨'
  },
  {
    key: 'soyabean',
    title: 'Soyabean',
    sub: 'Tasty & Full Energy',
    secret: 'Soyabean jaisi full energy se bhara rahe hamara 2027! 🍲💛'
  }
];

const cravingsGrid = document.getElementById('cravingsGrid');
CRAVINGS.forEach((item) => {
  const card = document.createElement('div');
  card.className = `craving-card ${item.featured ? 'featured-pig open' : ''}`;
  card.innerHTML = `
    <div class="craving-icon">${SVGS[item.key](58)}</div>
    <h3>${item.title}</h3>
    <p class="craving-sub">${item.sub}</p>
    <p class="craving-secret">${item.secret}</p>
  `;
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    showToast(`${item.title} unlocked! ✨`);
    launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.35);
  });
  cravingsGrid.appendChild(card);
});

// ---------- FLOATING ITEMS ENGINE (LIGHTWEIGHT FOR MOBILE, MAIN FOCUS: PIG) ----------
const floatingLayer = document.getElementById('floatingLayer');
const FLOATING_POOL = [
  { key: 'pig', label: 'Piggy 👑', note: 'Oink Oink! Krishnanand loves Dolly 🐷💛' },
  { key: 'pig', label: 'My Piggy', note: 'Happy New Year 2027 meri pyari Piggy! ✨' },
  { key: 'pig', label: 'Piggy 💛', note: 'Hamara personal naam — Piggy Forever! 👑' },
  { key: 'momos', label: 'Momos', note: 'Momos date loading in 2027! 🥟' },
  { key: 'golgappa', label: 'Golgappa', note: 'Teekha Golgappa time with Dolly! 🌶️' },
  { key: 'kajukatli', label: 'Kaju Katli', note: 'Kaju Katli se bhi zyada sweet ho tum! 💎' },
  { key: 'gobhi', label: 'Gobhi', note: 'Gobhi special floating just for us! ✨' },
  { key: 'soyabean', label: 'Soyabean', note: 'Soyabean vibes + Black & Gold Night! 🍲' }
];

function spawnFloatingItem(forcePig = false) {
  const chosen = forcePig
    ? FLOATING_POOL[Math.floor(Math.random() * 3)]
    : FLOATING_POOL[Math.floor(Math.random() * FLOATING_POOL.length)];

  const el = document.createElement('div');
  const isPig = chosen.key === 'pig';
  el.className = `floating-item ${isPig ? 'is-pig' : ''}`;

  const size = isPig ? 48 + Math.random() * 14 : 38 + Math.random() * 10;
  // Keep mostly near left/right edges so mobile reading stays super clear
  const leftPos = Math.random() > 0.5 ? (3 + Math.random() * 24) : (68 + Math.random() * 22);
  const duration = 10 + Math.random() * 6;
  const sway = (Math.random() * 36 - 18).toFixed(0) + 'px';
  const rot = (Math.random() * 18 - 9).toFixed(0) + 'deg';

  el.style.left = `${leftPos}%`;
  el.style.animationDuration = `${duration}s`;
  el.style.setProperty('--sway', sway);
  el.style.setProperty('--rot', rot);

  el.innerHTML = `${SVGS[chosen.key](size)}<span class="floating-label">${chosen.label}</span>`;

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    showToast(chosen.note);
    launchBurst(e.clientX, e.clientY);
    el.remove();
  });

  floatingLayer.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, duration * 1000 + 300);
}

let floatInterval = null;
function startFloating() {
  if (floatInterval) return;
  for (let i = 0; i < 4; i++) {
    setTimeout(() => spawnFloatingItem(i < 2), i * 650);
  }
  floatInterval = setInterval(() => {
    if (floatingLayer.childElementCount < 10) {
      spawnFloatingItem(false);
    }
  }, 1900);
}

// ---------- INTERACTIVE ROYAL PIGGY ----------
const PIGGY_MESSAGES = [
  '"Oink Oink! Happy New Year 2027 meri pyari Dolly! 💛"',
  '"Black colour + Golden night + Tum = Perfect 2027! ✨"',
  '"Piggy bola: Aaj raat sirf khushiyan aur pyar! 🐷👑"',
  '"Momos, Golgappa aur Kaju Katli treat pending hai! 😋"',
  '"Krishnanand ka dil sirf apni Piggy Dolly ke paas hai! 💛"',
  '"12 baje ka Big Surprise zaroor dekhna, meri jaan! 🕛✨"'
];

let pigTapCount = 0;
const interactivePiggy = document.getElementById('interactivePiggy');
const piggySpeech = document.getElementById('piggySpeech');
const pigTapCountEl = document.getElementById('pigTapCount');

interactivePiggy.addEventListener('click', () => {
  pigTapCount++;
  pigTapCountEl.textContent = pigTapCount;
  piggySpeech.textContent = PIGGY_MESSAGES[pigTapCount % PIGGY_MESSAGES.length];
  interactivePiggy.classList.add('boing');
  setTimeout(() => interactivePiggy.classList.remove('boing'), 200);

  const rect = interactivePiggy.getBoundingClientRect();
  launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  spawnFloatingItem(true);
});

document.getElementById('pigShowerBtn').addEventListener('click', () => {
  showToast('Royal Piggy Shower for Dolly! 🐷👑✨');
  for (let i = 0; i < 8; i++) {
    setTimeout(() => spawnFloatingItem(true), i * 180);
  }
  launchRandomFireworks(3);
});

// ---------- 3 GOLDEN GIFT BOXES ----------
document.querySelectorAll('.gift-box').forEach((box) => {
  box.addEventListener('click', () => {
    const alreadyOpen = box.classList.contains('opened');
    box.classList.add('opened');
    if (!alreadyOpen) {
      const rect = box.getBoundingClientRect();
      launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      showToast('Golden Gift Unwrapped! 🎁✨');
    }
  });
});

// ---------- MOBILE TOUCH SCRATCH CARD ----------
const scratchCanvas = document.getElementById('scratchCanvas');
const scratchCtx = scratchCanvas.getContext('2d');
let isScratching = false;
let scratchInitialized = false;

function initScratchCard() {
  const parent = scratchCanvas.parentElement;
  scratchCanvas.width = parent.offsetWidth || 340;
  scratchCanvas.height = parent.offsetHeight || 195;

  const grad = scratchCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
  grad.addColorStop(0, '#f5e6a3');
  grad.addColorStop(0.5, '#d4af37');
  grad.addColorStop(1, '#9c7a1c');

  scratchCtx.globalCompositeOperation = 'source-over';
  scratchCtx.fillStyle = grad;
  scratchCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

  scratchCtx.fillStyle = '#0a0907';
  scratchCtx.font = '600 16px Cinzel, serif';
  scratchCtx.textAlign = 'center';
  scratchCtx.fillText('✦ SCRATCH HERE, DOLLY ✦', scratchCanvas.width / 2, scratchCanvas.height / 2 - 4);
  scratchCtx.font = '400 12px Poppins, sans-serif';
  scratchCtx.fillText('Use your finger to reveal 💛', scratchCanvas.width / 2, scratchCanvas.height / 2 + 20);
  scratchInitialized = true;
}

function scratchAt(clientX, clientY) {
  const rect = scratchCanvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * scratchCanvas.width;
  const y = ((clientY - rect.top) / rect.height) * scratchCanvas.height;
  scratchCtx.globalCompositeOperation = 'destination-out';
  scratchCtx.beginPath();
  scratchCtx.arc(x, y, 26, 0, Math.PI * 2);
  scratchCtx.fill();
}

scratchCanvas.addEventListener('pointerdown', (e) => {
  isScratching = true;
  scratchCanvas.setPointerCapture(e.pointerId);
  scratchAt(e.clientX, e.clientY);
});
scratchCanvas.addEventListener('pointermove', (e) => {
  if (isScratching) scratchAt(e.clientX, e.clientY);
});
scratchCanvas.addEventListener('pointerup', () => { isScratching = false; });
scratchCanvas.addEventListener('pointercancel', () => { isScratching = false; });

document.getElementById('resetScratchBtn').addEventListener('click', () => {
  initScratchCard();
  showToast('Scratch card reset! ✨');
});

// ---------- SKY LANTERN WISH ----------
const lanternLayer = document.getElementById('lanternLayer');
const wishInput = document.getElementById('wishInput');
const launchLanternBtn = document.getElementById('launchLanternBtn');

function releaseSkyLantern(text) {
  const lantern = document.createElement('div');
  lantern.className = 'sky-lantern';
  lantern.style.left = `${15 + Math.random() * 55}%`;
  lantern.innerHTML = `<div class="lantern-body">💛</div><div class="lantern-wish">${text}</div>`;
  lanternLayer.appendChild(lantern);
  setTimeout(() => lantern.remove(), 11000);
}

launchLanternBtn.addEventListener('click', () => {
  const wish = wishInput.value.trim() || 'Always Happy Together in 2027 🐷💛';
  wishInput.blur();
  releaseSkyLantern(wish);
  wishInput.value = '';
  launchRandomFireworks(2);
  showToast('Tumhari 2027 wish aasman mein ud gayi! 🏮✨');
});

// ---------- COUNTDOWN & 12:00 AM MIDNIGHT BIG SURPRISE VAULT ----------
const targetTime = new Date('2027-01-01T00:00:00+05:30').getTime();
let vaultHasUnlocked = false;

const vaultLocked = document.getElementById('vaultLocked');
const vaultUnlocked = document.getElementById('vaultUnlocked');
const vaultCountdownText = document.getElementById('vaultCountdownText');

function unlockMidnightVault() {
  if (vaultHasUnlocked) return;
  vaultHasUnlocked = true;
  vaultLocked.classList.add('hidden-vault');
  vaultUnlocked.classList.remove('hidden-vault');

  document.getElementById('countdownLabel').textContent = '✨ 12:00 AM! HAPPY NEW YEAR 2027 DOLLY! 🐷💛 ✨';
  document.getElementById('cdDays').textContent = '20';
  document.getElementById('cdHours').textContent = '27';
  document.getElementById('cdMinutes').textContent = '🐷';
  document.getElementById('cdSeconds').textContent = '💛';

  if (lockOverlay.classList.contains('fade-out')) {
    launchRandomFireworks(8);
    for (let i = 0; i < 8; i++) {
      setTimeout(() => spawnFloatingItem(true), i * 200);
    }
    showToast('🕛 12:00 AM! BIG SURPRISE UNLOCKED! 👑🎆');
  }
}

function updateCountdown() {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    unlockMidnightVault();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const dStr = String(days).padStart(2, '0');
  const hStr = String(hours).padStart(2, '0');
  const mStr = String(mins).padStart(2, '0');
  const sStr = String(secs).padStart(2, '0');

  document.getElementById('cdDays').textContent = dStr;
  document.getElementById('cdHours').textContent = hStr;
  document.getElementById('cdMinutes').textContent = mStr;
  document.getElementById('cdSeconds').textContent = sStr;

  vaultCountdownText.textContent = days > 0
    ? `${dStr}d ${hStr}:${mStr}:${sStr}`
    : `${hStr}:${mStr}:${sStr}`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById('tryOpenVaultBtn').addEventListener('click', () => {
  if (Date.now() >= targetTime) {
    unlockMidnightVault();
  } else {
    vaultLocked.classList.remove('shake');
    void vaultLocked.offsetWidth;
    vaultLocked.classList.add('shake');
    showToast('Thoda sabar karo meri Piggy! Theek 12:00 AM par khulega 🕛💛');
  }
});

document.getElementById('grandFinaleBtn').addEventListener('click', () => {
  launchRandomFireworks(9);
  for (let i = 0; i < 10; i++) {
    setTimeout(() => spawnFloatingItem(true), i * 160);
  }
  releaseSkyLantern('Happy New Year 2027 Krishnanand & Dolly 💛🐷');
  showToast('Happy New Year 2027 Meri Jaan Dolly! 🎆👑💛');
});

// ---------- PHOTO LIGHTBOX ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

document.querySelectorAll('.photo-item').forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    lightboxImg.src = img.src;
    lightboxCaption.textContent = card.dataset.caption || '';
    lightbox.classList.remove('hidden');
  });
});

document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.add('hidden'));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.add('hidden'); });

// ---------- LOVE LETTER ENVELOPE ----------
const letterEnvelope = document.getElementById('letterEnvelope');
const letterPaper = document.getElementById('letterPaper');
const closeLetterBtn = document.getElementById('closeLetterBtn');

letterEnvelope.addEventListener('click', () => {
  letterPaper.classList.remove('hidden-letter');
  letterEnvelope.style.display = 'none';
  launchRandomFireworks(2);
  showToast('Midnight Letter Opened 💌✨');
});

closeLetterBtn.addEventListener('click', () => {
  letterPaper.classList.add('hidden-letter');
  letterEnvelope.style.display = 'flex';
});

// ---------- TOAST HELPER ----------
let toastTimer = null;
const toastEl = document.getElementById('toast');
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// ---------- GENTLE WEB AUDIO MUSIC BOX ----------
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;
const musicBtn = document.getElementById('musicBtn');

const MELODY_NOTES = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25];
let noteIdx = 0;

function playSoftNote(freq) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 1.25);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 1.3);
}

function toggleMusic(forceStart = false) {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();

  if (musicPlaying && !forceStart) {
    musicPlaying = false;
    clearInterval(musicTimer);
    musicBtn.textContent = '🔇';
  } else if (!musicPlaying) {
    musicPlaying = true;
    musicBtn.textContent = '🔊';
    playSoftNote(MELODY_NOTES[noteIdx % MELODY_NOTES.length]);
    noteIdx++;
    musicTimer = setInterval(() => {
      playSoftNote(MELODY_NOTES[noteIdx % MELODY_NOTES.length]);
      noteIdx++;
    }, 680);
  }
}

musicBtn.addEventListener('click', () => toggleMusic(false));
document.getElementById('fireworkBtn').addEventListener('click', () => launchRandomFireworks(4));

// ---------- LIGHTWEIGHT MOBILE STARRY SKY & FIREWORKS ----------
const skyCanvas = document.getElementById('skyCanvas');
const skyCtx = skyCanvas.getContext('2d');
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');
let stars = [];
let particles = [];
const FW_COLORS = ['#FFD700', '#FFF2A6', '#D4AF37', '#FFB6C1', '#FFFFFF'];

function resizeCanvases() {
  skyCanvas.width = window.innerWidth;
  skyCanvas.height = window.innerHeight;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  stars = Array.from({ length: 75 }, () => ({
    x: Math.random() * skyCanvas.width,
    y: Math.random() * skyCanvas.height,
    r: Math.random() * 1.5 + 0.4,
    alpha: Math.random(),
    speed: Math.random() * 0.014 + 0.004,
    gold: Math.random() > 0.45
  }));
  if (scratchInitialized) initScratchCard();
}

function drawStars() {
  skyCtx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);
  for (const s of stars) {
    s.alpha += s.speed;
    const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.75;
    skyCtx.beginPath();
    skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    skyCtx.fillStyle = s.gold
      ? `rgba(255, 223, 128, ${opacity})`
      : `rgba(255, 255, 255, ${opacity * 0.85})`;
    skyCtx.fill();
  }
  requestAnimationFrame(drawStars);
}

function launchBurst(x, y) {
  const count = 30;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = Math.random() * 4 + 1.3;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.018 + 0.014,
      size: Math.random() * 2.4 + 1.1,
      color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]
    });
  }
}

function launchRandomFireworks(times = 3) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.14 + Math.random() * 0.35);
      launchBurst(x, y);
    }, i * 320);
  }
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.vx *= 0.985;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    fwCtx.globalAlpha = p.life;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fillStyle = p.color;
    fwCtx.fill();
  }
  fwCtx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

window.addEventListener('resize', resizeCanvases);
resizeCanvases();
drawStars();
animateFireworks();

setInterval(() => {
  if (lockOverlay.classList.contains('fade-out')) {
    launchRandomFireworks(1);
  }
}, 7500);
