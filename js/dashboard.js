/* =============================================
   VITALLIFE — DASHBOARD JS
   ============================================= */

/* ---------- Tab switching ---------- */
function switchTab(name) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.bottom-nav-item').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('tab-' + name);
  if (panel) panel.classList.add('active');
  const btn = document.getElementById('nav-' + name);
  if (btn) btn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ---------- Proof modal ---------- */
function openProofModal() {
  const modal = document.getElementById('proof-modal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}
function closeProofModal() {
  const modal = document.getElementById('proof-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}
function handleProofFile(input) {
  if (input.files && input.files[0]) {
    const preview = document.getElementById('file-preview');
    const nameEl  = document.getElementById('file-name');
    if (preview && nameEl) {
      nameEl.textContent = input.files[0].name;
      preview.style.display = 'flex';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}
function handleProofDrop(e) {
  e.preventDefault();
  document.getElementById('upload-area').classList.remove('dragover');
  const files = e.dataTransfer.files;
  if (files && files[0]) {
    const dt = new DataTransfer();
    dt.items.add(files[0]);
    const input = document.getElementById('proof-file');
    input.files = dt.files;
    handleProofFile(input);
  }
}
function submitProof() {
  closeProofModal();
  completeMission();
}

/* ---------- Mission complete ---------- */
let missionDone = false;
function completeMission() {
  if (missionDone) return;
  missionDone = true;
  document.getElementById('complete-btn').style.display = 'none';
  document.getElementById('mission-done').style.display = 'flex';
  let pts = parseInt(document.getElementById('pts-count').textContent) + 50;
  document.getElementById('pts-count').textContent = pts;
  document.getElementById('pts-display').textContent = pts;
  document.getElementById('pts-display').style.animation = 'none';
  requestAnimationFrame(() => {
    document.getElementById('pts-display').style.animation = 'complete-pop 0.4s ease both';
  });
  if (typeof launchConfetti === 'function') launchConfetti();
  renderWeekView();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ---------- Week view (navigable) ---------- */
const weekData = [
  {
    label: 'Week 1 — Reset',
    status: 'done',
    pillClass: 'done',
    pillText: 'Complete',
    days: [
      { d:1,  done:true  }, { d:2,  done:true  }, { d:3,  done:true  },
      { d:4,  done:true  }, { d:5,  done:true  }, { d:6,  done:true  },
      { d:7,  done:true  }
    ],
    summary: '7/7 missions complete ✓'
  },
  {
    label: 'Week 2 — Build',
    status: 'active',
    pillClass: 'active',
    pillText: 'In Progress',
    days: [
      { d:8,  done:false, active:true },
      { d:9,  locked:true }, { d:10, locked:true }, { d:11, locked:true },
      { d:12, locked:true }, { d:13, locked:true }, { d:14, locked:true }
    ],
    summary: '1/7 missions this week'
  },
  {
    label: 'Week 3 — Lock In',
    status: 'locked',
    pillClass: 'locked',
    pillText: 'Unlocks Day 15',
    days: [
      { d:15, locked:true }, { d:16, locked:true }, { d:17, locked:true },
      { d:18, locked:true }, { d:19, locked:true }, { d:20, locked:true },
      { d:21, locked:true }
    ],
    summary: 'Unlocks on Day 15'
  }
];
let currentWeekIdx = 1;

function renderWeekView() {
  const week = weekData[currentWeekIdx];
  const day8done = missionDone;

  const labelEl   = document.getElementById('week-view-label');
  const statusEl  = document.getElementById('week-view-status');
  const rowEl     = document.getElementById('streak-row');
  const summaryEl = document.getElementById('week-view-summary');
  const prevBtn   = document.getElementById('btn-prev-week');
  const nextBtn   = document.getElementById('btn-next-week');

  if (labelEl)   labelEl.textContent  = week.label;
  if (summaryEl) summaryEl.textContent = week.summary;
  if (prevBtn)   prevBtn.disabled = currentWeekIdx === 0;
  if (nextBtn)   nextBtn.disabled = currentWeekIdx === weekData.length - 1;

  if (statusEl) {
    const pill = document.createElement('span');
    pill.className = 'week-pill ' + week.pillClass;
    pill.textContent = week.pillText;
    statusEl.innerHTML = '';
    statusEl.appendChild(pill);
  }

  if (rowEl) {
    let html = '';
    week.days.forEach(day => {
      if (day.locked) {
        html += `<div class="day-circle" style="opacity:0.3;" title="Day ${day.d}">${day.d}</div>`;
      } else if (day.active) {
        const done = (day.d === 8 && day8done);
        const cls  = done ? 'done' : 'active';
        const inner = done ? '&#10003;' : day.d;
        html += `<div class="day-circle ${cls}" title="Day ${day.d}">${inner}</div>`;
      } else if (day.done) {
        html += `<div class="day-circle done" title="Day ${day.d}">&#10003;</div>`;
      } else {
        html += `<div class="day-circle" title="Day ${day.d}">${day.d}</div>`;
      }
    });
    rowEl.innerHTML = html;
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function changeWeekView(dir) {
  const next = currentWeekIdx + dir;
  if (next >= 0 && next < weekData.length) {
    currentWeekIdx = next;
    renderWeekView();
  }
}

/* ---------- Leaderboard ---------- */
const leaderboardData = [
  { rank:1, name:'P. Kanok***', pts:1240 },
  { rank:2, name:'A. Wan***',   pts:1105 },
  { rank:3, name:'Sarawut K.',  pts:847, isUser:true },
  { rank:4, name:'N. Supa***',  pts:820 },
  { rank:5, name:'T. Prae***',  pts:790 },
  { rank:6, name:'C. Mali***',  pts:755 },
  { rank:7, name:'S. Bow***',   pts:720 },
  { rank:8, name:'R. Nit***',   pts:685 },
  { rank:9, name:'M. Jum***',   pts:650 },
  { rank:10, name:'L. Dao***',  pts:610 }
];

function renderLeaderboard() {
  const el = document.getElementById('leaderboard-list');
  if (!el) return;
  const medals = { 1:'🥇', 2:'🥈', 3:'🥉' };
  el.innerHTML = leaderboardData.map(r => `
    <div class="leaderboard-row ${r.isUser ? 'highlight' : ''}">
      <span class="lb-rank">${medals[r.rank] || r.rank}</span>
      <span class="lb-name">${r.name}${r.isUser ? ' 👈' : ''}</span>
      <span class="lb-pts">${r.pts} pts</span>
    </div>
  `).join('');
}

/* ---------- Mini mission list (Missions tab) ---------- */
const week2Missions = [
  { day:8,  en:'Introduce Intermittent Fasting 12:12', tag:'nutrition', status:'active' },
  { day:9,  en:'First Resistance Training',            tag:'movement',  status:'locked' },
  { day:10, en:'Hydration Audit',                      tag:'nutrition', status:'locked' },
  { day:11, en:'Extend Fasting to 14:10',              tag:'nutrition', status:'locked' },
  { day:12, en:'Zone 2 Cardio 30 min',                 tag:'movement',  status:'locked' },
  { day:13, en:'Gut Health Introduction',              tag:'nutrition', status:'locked' },
  { day:14, en:'Second Resistance Training + Review',  tag:'movement',  status:'locked' }
];

function renderMiniMissions() {
  const el = document.getElementById('mini-missions');
  if (!el) return;
  el.innerHTML = week2Missions.map(m => {
    const isLocked = m.status === 'locked';
    const isActive = m.status === 'active';
    return `
      <div class="card" style="display:flex;align-items:center;gap:12px;padding:14px 16px;${isLocked ? 'opacity:0.55;' : ''}">
        <div style="min-width:36px;height:36px;border-radius:50%;background:${isActive ? 'var(--gold)' : isLocked ? 'var(--border)' : 'var(--success)'};display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:800;color:${!isLocked ? 'white' : 'var(--text-2)'};">
          ${isLocked ? '<i data-lucide="lock" style="width:12px;height:12px;"></i>' : m.day}
        </div>
        <div style="flex:1;">
          <div style="font-size:0.875rem;font-weight:600;">${m.en}</div>
          <span class="tag tag-${m.tag}" style="font-size:0.68rem;margin-top:4px;display:inline-block;">${m.tag}</span>
        </div>
        ${isActive ? '<span class="badge badge-gold" style="font-size:0.68rem;">Today</span>' : ''}
      </div>
    `;
  }).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ---------- Metric bars (Progress tab) ---------- */
const metrics = [
  { label_en:'Sleep Quality',    day1:5, today:7, color:'var(--sleep)'     },
  { label_en:'Morning Energy',   day1:4, today:7, color:'var(--movement)'  },
  { label_en:'Stress Level',     day1:7, today:5, color:'var(--stress)', invert:true },
  { label_en:'Overall Wellbeing',day1:5, today:7, color:'var(--nutrition)' },
  { label_en:'Focus & Clarity',  day1:4, today:6, color:'var(--mindset)'   }
];

function renderMetricBars() {
  const el = document.getElementById('metric-bars');
  if (!el) return;
  el.innerHTML = metrics.map(m => {
    const day1Pct  = (m.day1 / 10) * 100;
    const todayPct = (m.today / 10) * 100;
    const improved = m.invert ? m.today < m.day1 : m.today > m.day1;
    const diff = Math.abs(m.today - m.day1);
    const diffLabel = improved ? `+${diff} ↑` : diff > 0 ? `-${diff} ↓` : '—';
    const diffColor = improved ? 'var(--success)' : 'var(--text-2)';
    return `
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:0.82rem;font-weight:600;">${m.label_en}</span>
          <span style="font-size:0.78rem;font-weight:600;color:${diffColor};">${diffLabel}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:0.68rem;color:var(--text-2);min-width:42px;">Day 1</span>
            <div class="progress-bar" style="flex:1;height:8px;">
              <div class="progress-bar-fill bar-animate" style="width:${day1Pct}%;background:var(--border);opacity:0.8;"></div>
            </div>
            <span style="font-size:0.68rem;font-weight:600;min-width:16px;text-align:right;">${m.day1}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:0.68rem;color:var(--text-2);min-width:42px;">Today</span>
            <div class="progress-bar" style="flex:1;height:8px;">
              <div class="progress-bar-fill bar-animate" style="width:${todayPct}%;background:${m.color};"></div>
            </div>
            <span style="font-size:0.68rem;font-weight:600;min-width:16px;text-align:right;">${m.today}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ---------- Greeting (English only) ---------- */
function setGreeting() {
  const h = new Date().getHours();
  const msg = h < 12 ? 'Good morning ☀️' : h < 17 ? 'Good afternoon 🌤' : 'Good evening 🌆';
  const el = document.getElementById('greeting');
  if (el) el.textContent = msg;
}

/* ---------- Leaderboard styles ---------- */
function injectLbStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .leaderboard-row { display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.82rem; }
    .leaderboard-row:last-child { border-bottom:none; }
    .leaderboard-row.highlight { background:var(--gold-light,#FFF8E8);margin:0 -8px;padding:8px;border-radius:8px;border:none;font-weight:600; }
    .lb-rank { min-width:28px;font-size:0.9rem; }
    .lb-name { flex:1; }
    .lb-pts  { font-weight:600;color:var(--gold); }
    .day-circles { display:flex;gap:8px;flex-wrap:wrap; }
    .progress-ring-wrap { display:flex;flex-direction:column;align-items:center;gap:8px; }
    .progress-ring-num  { font-size:0.85rem;font-weight:800; }
    .progress-ring-sub  { font-size:0.6rem;color:var(--text-2); }
    .progress-ring-label{ font-size:0.72rem;font-weight:600;color:var(--text-2); }
  `;
  document.head.appendChild(style);
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  injectLbStyles();
  setGreeting();
  renderWeekView();
  renderLeaderboard();
  renderMiniMissions();
  renderMetricBars();
  if (typeof lucide !== 'undefined') lucide.createIcons();
});
