/* ══════════════════════════════════════════
   MAHAVEER KANCHI — PORTFOLIO MAIN SCRIPT
   ══════════════════════════════════════════ */

// ── Typing terminal effect ──
(function typeTerminal() {
  const body = document.getElementById('terminalBody');
  let i = 0;
  function nextLine() {
    if (i >= terminalLines.length) return;
    const div = document.createElement('div');
    div.innerHTML = terminalLines[i].text || '&nbsp;';
    body.appendChild(div);
    i++;
    setTimeout(nextLine, 160);
  }
  nextLine();
})();

// ── Render Skills ──
(function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = skillsData.map(s => `
    <div class="skill-card fade-in">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-cat">${s.cat}</div>
      <div class="skill-tags">
        ${s.tags.map(t => `<span class="tag ${s.tagClass}">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
})();

// ── Render Coding Profiles (LeetCode / HackerRank) ──
(function renderCodingProfiles() {
  const grid = document.getElementById('codingGrid');
  if (!grid) return;
  grid.innerHTML = codingProfiles.map(p => `
    <div class="coding-card fade-in">
      <div class="coding-top">
        <div class="coding-icon">${p.icon}</div>
        <a href="${p.url}" target="_blank" class="proj-link">↗ View Profile</a>
      </div>
      <div class="coding-name">${p.name}</div>
      <div class="coding-handle">@${p.handle}</div>
      <div class="coding-stat-row">
        <div class="coding-stat-num">${p.stat}</div>
        <div class="coding-stat-label">${p.statLabel}</div>
      </div>
      <p class="coding-detail">${p.detail}</p>
    </div>
  `).join('');
})();

// ── Render Projects ──
(function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = projectsData.map(p => `
    <div class="proj-card fade-in">
      <div class="proj-top">
        <div class="proj-icon">${p.icon}</div>
        <div class="proj-links">
          ${p.links.map(l => `<a href="${l.url}" target="_blank" class="proj-link">${l.label}</a>`).join('')}
        </div>
      </div>
      <div class="proj-title">${p.title}</div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-stack">
        ${p.stack.map(s => `<span class="tag ${s.cls}">${s.t}</span>`).join('')}
      </div>
      <div class="proj-metric">${p.metric}</div>
    </div>
  `).join('');
})();

// ── Render Experience Timeline ──
(function renderExperience() {
  const wrap = document.getElementById('expTimeline');
  wrap.innerHTML = experienceData.map(e => `
    <div class="exp-item fade-in">
      <div class="exp-header">
        <div class="exp-role">${e.role}</div>
        <div class="exp-date">${e.date}</div>
      </div>
      <div class="exp-org">${e.org}</div>
      <ul class="exp-bullets">
        ${e.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `).join('');
})();

// ── Render Certifications ──
(function renderCerts() {
  const grid = document.getElementById('certsGrid');
  grid.innerHTML = certsData.map(c => `
    <div class="cert-card fade-in">
      <div class="cert-badge">${c.badge}</div>
      <div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-issuer">${c.issuer}</div>
        <div class="cert-detail">${c.detail}</div>
      </div>
    </div>
  `).join('');
})();

// ── Render Education ──
(function renderEducation() {
  const grid = document.getElementById('eduGrid');
  grid.innerHTML = educationData.map(e => `
    <div class="edu-card fade-in">
      <div class="edu-degree">${e.degree}</div>
      <div class="edu-inst">${e.inst}</div>
      <div class="edu-meta">
        <div class="edu-score">${e.score} <small>${e.scoreUnit}</small></div>
        <div class="edu-year">${e.year}</div>
      </div>
    </div>
  `).join('');
})();

// ── Scroll fade-in animation ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
// Observe after render
setTimeout(() => {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}, 50);

// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 30) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── Mobile menu toggle ──
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

// ── Contact form (demo only — connect to Formspree/EmailJS for real use) ──
document.getElementById('sendBtn').addEventListener('click', () => {
  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const msg = document.getElementById('formMessage').value.trim();
  const successMsg = document.getElementById('formMsg');

  if (!name || !email || !msg) {
    alert('Please fill in your name, email, and message.');
    return;
  }
  successMsg.style.display = 'block';
  setTimeout(() => { successMsg.style.display = 'none'; }, 4000);
  document.getElementById('formName').value = '';
  document.getElementById('formEmail').value = '';
  document.getElementById('formSubject').value = '';
  document.getElementById('formMessage').value = '';
});
