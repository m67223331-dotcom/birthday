/* ==========================================================
   ✏️ الإعدادات — عدّل هنا النصوص والأسئلة براحتك
   ========================================================== */
const CONFIG = {
  name: 'إسراء',
  password: 'LOVE',
};

// ✏️ الرسالة اللي بتتكتب على الورقة بعد فتح الظرف
const LETTER = {
  title: 'إلى إسراء ❤️',
  body: '«لم أعد أبحث عن شخص يكمل حكايتي، فقد أصبحتِ أنتِ أجمل ما فيها، وكل ما أتمناه أن تظلي جزءًا من أيامي القادمة، وأن تعرفي دائمًا أن وجودك في حياتي ليس شيئًا عابرًا، بل شيء أقدّره وأختاره كل يوم.»',
  sign: 'كل سنة وأنتِ طيبة ❤️',
};

// ✏️ ألغاز الكنز (الإجابات بتتقبل بدون تشكيل أو همزات)
const HUNT = [
  { q: 'بتطلع بالليل وبتنوّر السما، والناس بتتمنى تحتها... إيه هو؟',
    answers: ['القمر', 'قمر', 'النجمه', 'نجمه'],
    hint: 'بص فوق بالليل.' },
  { q: 'حاجة بتتحط عليها شمع في كل عيد ميلاد... إيه هي؟',
    answers: ['التورته', 'تورته', 'الكيك', 'كيك', 'الكيكه', 'كيكه'],
    hint: 'بتتاكل وبتتقسم.' },
  { q: 'إيه الكلمة السر اللي دخلتي بيها الموقع؟',
    answers: ['love', 'حب'],
    hint: 'أربع حروف إنجليزي.' },
  { q: 'مين اللي عمل الموقع ده؟',
    answers: ['محمد', 'mohamed', 'mohammed', 'محمد'],
    hint: 'اللي بيحبك.' },
];

/* ==========================================================
   الكود
   ========================================================== */
const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = (s) => s.toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/\s+/g, ' ').trim();

function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

/* ---------- 1) كلمة السر + الموسيقى ---------- */
const bgm = $('#bgm');
const musicBtn = $('#musicBtn');

$('#lockForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#pass');
  if (input.value.trim().toUpperCase() === CONFIG.password) {
    $('#lock').hidden = true;
    $('#content').hidden = false;
    musicBtn.hidden = false;
    bgm.volume = 0.6;
    bgm.play().catch(() => musicBtn.classList.add('off'));
    window.scrollTo(0, 0);
    confettiBurst(160);
    launchBalloons(14);
  } else {
    $('#lockMsg').textContent = 'قربتي! جربي تاني يا قمر 😉';
    shake(input);
    input.select();
  }
});

musicBtn.addEventListener('click', () => {
  if (bgm.paused) { bgm.play(); musicBtn.classList.remove('off'); }
  else { bgm.pause(); musicBtn.classList.add('off'); }
});

/* ---------- كونفيتي ---------- */
const cv = $('#confetti');
const cx = cv.getContext('2d');
let parts = [];
let raf = null;
const COLORS = ['#ff8aa5', '#f6cf84', '#fff2e8', '#d94f77', '#c79bff'];

function sizeCanvas() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener('resize', sizeCanvas);
sizeCanvas();

function confettiBurst(n = 160) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    parts.push({
      x: Math.random() * cv.width,
      y: -20 - Math.random() * cv.height * 0.5,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      c: COLORS[i % COLORS.length],
    });
  }
  if (!raf) loop();
}

function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter((p) => p.y < cv.height + 30);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    cx.fillStyle = p.c;
    cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cx.restore();
  }
  if (parts.length) raf = requestAnimationFrame(loop);
  else { raf = null; cx.clearRect(0, 0, cv.width, cv.height); }
}

/* ---------- بالونات ---------- */
function launchBalloons(n = 16) {
  if (reduceMotion) return;
  const box = $('#balloons');
  for (let i = 0; i < n; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = Math.random() * 95 + '%';
    b.style.background = COLORS[i % COLORS.length];
    b.style.animationDuration = 6 + Math.random() * 5 + 's';
    b.style.animationDelay = Math.random() * 2.5 + 's';
    box.appendChild(b);
    setTimeout(() => b.remove(), 14000);
  }
}

/* ---------- 3) كروت الهدايا (الكروت مكتوبة في index.html) ---------- */
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', () => card.classList.toggle('open'));
  const img = card.querySelector('.pic');
  const showPlaceholder = () => {
    const ph = document.createElement('div');
    ph.className = 'noimg';
    ph.textContent = '📷';
    img.replaceWith(ph);
  };
  img.addEventListener('error', showPlaceholder);
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
});

/* ---------- 7) الكنز ---------- */
let stageIdx = 0;
let wrong = 0;

function renderDots() {
  $('#dots').innerHTML = HUNT.map((_, i) => `<i class="${i < stageIdx ? 'done' : ''}"></i>`).join('');
}

function renderStage() {
  renderDots();
  const box = $('#stage');

  if (stageIdx >= HUNT.length) {
    box.innerHTML = '<div class="final"><h3>وصلتي! 🎉</h3></div>';
    setTimeout(openFinale, 1300);
    return;
  }

  const s = HUNT[stageIdx];
  wrong = 0;
  box.innerHTML = `
    <p class="q">${s.q}</p>
    <div class="row">
      <input id="ans" type="text" placeholder="اكتبي إجابتك" autocomplete="off">
      <button id="check" class="btn" type="button">تأكيد</button>
    </div>
    <p id="hint" class="hint" role="status"></p>`;

  const input = $('#ans');
  const check = () => {
    const v = norm(input.value);
    if (!v) return;
    if (s.answers.some((a) => norm(a) === v)) {
      stageIdx++;
      renderStage();
    } else {
      wrong++;
      shake(input);
      $('#hint').textContent = wrong >= 2 ? `تلميح: ${s.hint}` : 'مش دي، جربي تاني 😉';
      input.select();
    }
  };
  $('#check').addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
}
renderStage();

/* ---------- الشاشة الأخيرة: الورود والظرف والرسالة ---------- */
const finale = $('#finale');
const envelope = $('#envelope');
let petalsDone = false;
let envOpened = false;

function spawnPetals() {
  if (petalsDone || reduceMotion) return;
  petalsDone = true;
  const kinds = [
    { e: '🌹', s: 1.7 }, { e: '🌷', s: 1.5 }, { e: '🌸', s: 1.4 },
    { e: '💗', s: 1.0 }, { e: '💕', s: 1.0 }, { e: '❤️', s: 0.9 }, { e: '🌺', s: 1.5 },
  ];
  const box = $('#petals');
  for (let i = 0; i < 26; i++) {
    const k = kinds[i % kinds.length];
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = k.e;
    p.style.left = Math.random() * 96 + '%';
    p.style.fontSize = k.s * (0.8 + Math.random() * 0.5) + 'rem';
    p.style.setProperty('--sway', (Math.random() * 90 - 45) + 'px');
    p.style.animationDuration = 12 + Math.random() * 10 + 's';
    p.style.animationDelay = -Math.random() * 20 + 's';
    box.appendChild(p);
  }
}

function openFinale() {
  // نهدّي الشاشة: نشيل البالونات والكونفيتي اللي كانت قبل كده
  $('#balloons').innerHTML = '';
  parts = [];
  finale.hidden = false;
  document.body.style.overflow = 'hidden';
  spawnPetals();
  requestAnimationFrame(() => requestAnimationFrame(() => finale.classList.add('show')));
}

async function typeInto(el, text, speed) {
  el.classList.add('typing');
  for (const ch of text) {
    el.textContent += ch;
    const slow = ch === '،' || ch === '.' || ch === '»';
    await sleep(reduceMotion ? 0 : slow ? speed * 5 : speed);
  }
  el.classList.remove('typing');
}

async function openEnvelope() {
  if (envOpened) return;
  envOpened = true;
  envelope.classList.add('open');
  $('#envHint').classList.add('gone');
  await sleep(reduceMotion ? 0 : 1700);
  $('#envWrap').classList.add('reading');
  await sleep(reduceMotion ? 0 : 1000);
  await typeInto($('#paperTitle'), LETTER.title, 80);
  await sleep(400);
  await typeInto($('#paperBody'), LETTER.body, 60);
  await sleep(500);
  await typeInto($('#paperSign'), LETTER.sign, 80);
  $('#backBtn').hidden = false;
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
});

$('#backBtn').addEventListener('click', () => {
  finale.classList.remove('show');
  setTimeout(() => { finale.hidden = true; document.body.style.overflow = ''; }, 1200);
});
