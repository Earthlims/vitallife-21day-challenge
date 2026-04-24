/* =============================================
   VITALLIFE — REGISTRATION FLOW JS
   ============================================= */

let currentStep = 0;

function goToStep(step) {
  // Hide all steps
  document.querySelectorAll('.reg-step-content').forEach(el => el.classList.remove('active'));

  // Show target step
  const stepId = step === '2b' ? 'step-2b' : 'step-' + step;
  const el = document.getElementById(stepId);
  if (el) el.classList.add('active');

  // Show/hide progress bar
  const showProgress = step !== 0 && step !== '0';
  document.getElementById('progress-bar-row').style.display = showProgress ? 'block' : 'none';

  // Update heading
  const headings = {
    0: { th: 'เริ่มต้น 21 วันของคุณ', en: 'Start Your 21 Days' },
    1: { th: 'ข้อมูลพื้นฐาน', en: 'Basic Information' },
    2: { th: 'ข้อมูลสุขภาพเริ่มต้น', en: 'Health Baseline' },
    '2b': { th: 'เชื่อมต่อ Wearable (ไม่บังคับ)', en: 'Connect Wearable (Optional)' },
    3: { th: 'สมัครสำเร็จ! 🎉', en: 'You\'re In! 🎉' }
  };
  const lang = localStorage.getItem('vl-lang') || 'th';
  const h = headings[step];
  if (h) {
    document.getElementById('reg-heading').textContent = h[lang] || h.th;
    const subs = { 0: { th: 'ฟรี ไม่ต้องใช้บัตรเครดิต ไม่ต้องใช้อุปกรณ์', en: 'Free · No credit card · No equipment needed' }, 3: { th: 'ยินดีต้อนรับสู่ชุมชน VitalLife', en: 'Welcome to the VitalLife community' } };
    if (subs[step]) document.getElementById('reg-subhead').textContent = subs[step][lang] || subs[step].th;
    else document.getElementById('reg-subhead').textContent = '';
  }

  // Update progress indicator
  updateProgressBar(step);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentStep = step;

  // Launch confetti on success
  if (step === 3) {
    setTimeout(() => launchConfetti(), 300);
    // Save to localStorage
    const data = {
      name: document.getElementById('s1-name')?.value,
      email: document.getElementById('s1-email')?.value,
      sleep: document.getElementById('s2-sleep')?.value,
      energy: document.getElementById('s2-energy')?.value,
      concern: document.getElementById('s2-concern')?.value,
      goal: document.getElementById('s2-goal')?.value,
      registered: new Date().toISOString()
    };
    localStorage.setItem('vl-participant', JSON.stringify(data));
  }
}

function updateProgressBar(step) {
  const numStep = parseInt(step) || 0;
  [1, 2, 3].forEach(n => {
    const stepEl = document.getElementById('prog-s' + n);
    if (!stepEl) return;
    stepEl.classList.remove('active', 'done');
    if (n < numStep) stepEl.classList.add('done');
    else if (n === numStep) stepEl.classList.add('active');
    const numEl = stepEl.querySelector('.reg-step-num');
    if (numEl) {
      if (n < numStep) numEl.textContent = '✓';
      else numEl.textContent = n;
    }
  });
  const line12 = document.getElementById('line-1-2');
  const line23 = document.getElementById('line-2-3');
  if (line12) line12.classList.toggle('done', numStep > 1);
  if (line23) line23.classList.toggle('done', numStep > 2);
}

function validateStep1() {
  const name = document.getElementById('s1-name')?.value.trim();
  const age = document.getElementById('s1-age')?.value;
  const email = document.getElementById('s1-email')?.value.trim();
  const errEl = document.getElementById('s1-error');
  const lang = localStorage.getItem('vl-lang') || 'th';

  const errors = {
    name: { th: 'กรุณากรอกชื่อ-นามสกุล', en: 'Please enter your full name' },
    age: { th: 'กรุณากรอกอายุ (18–99)', en: 'Please enter a valid age (18–99)' },
    email: { th: 'กรุณากรอกอีเมลที่ถูกต้อง', en: 'Please enter a valid email address' }
  };

  if (!name) { showError(errEl, errors.name[lang]); return; }
  if (!age || age < 18 || age > 99) { showError(errEl, errors.age[lang]); return; }
  if (!email || !email.includes('@')) { showError(errEl, errors.email[lang]); return; }

  errEl.style.display = 'none';
  goToStep(2);
}

function showError(el, msg) {
  el.textContent = msg;
  el.style.display = 'block';
  el.style.animation = 'none';
  requestAnimationFrame(() => { el.style.animation = 'fade-up 0.3s ease both'; });
}

function goToStepWearable() {
  goToStep('2b');
}

/* VitalLife Patient redirect */
function selectVitalLife() {
  const overlay = document.getElementById('redirect-overlay');
  overlay.classList.add('open');
  // Auto-dismiss after 4 seconds in demo mode
  setTimeout(() => {
    overlay.classList.remove('open');
  }, 4000);
}

/* Wearable tooltip */
function showWearableTooltip(id) {
  const cards = document.querySelectorAll('.wearable-card');
  cards.forEach(c => c.classList.remove('show-tooltip'));
  const card = document.getElementById(id);
  if (card) {
    card.classList.add('show-tooltip');
    setTimeout(() => card.classList.remove('show-tooltip'), 2500);
  }
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  goToStep(0);
});
