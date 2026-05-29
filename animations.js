document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. SCROLL PROGRESS BAR ── */
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:3px;width:0%;z-index:99999;
    background:linear-gradient(90deg,#36d1dc,#117ecb,#5b86e5);
    transition:width .12s linear;pointer-events:none;
    box-shadow:0 0 8px rgba(54,209,220,.6);
  `;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });

  /* ── 2. ACTIVE NAV LINK ── */
  const page = window.location.pathname.split('/').pop() || 'home.html';
  document.querySelectorAll('nav ul li a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || href === './' + page || href.endsWith('/' + page)) {
      a.style.cssText += 'border-bottom:2.5px solid rgba(255,255,255,.9);font-weight:800;';
    }
  });

  /* ── 3. RIPPLE en botones y grade-cards ── */
  const styleRipple = document.createElement('style');
  styleRipple.textContent = `
    @keyframes rippleAnim{to{transform:scale(3);opacity:0}}
    .ripple-host{position:relative;overflow:hidden}
    .ripple-dot{position:absolute;border-radius:50%;background:rgba(255,255,255,.35);
      transform:scale(0);animation:rippleAnim .55s linear forwards;pointer-events:none}
  `;
  document.head.appendChild(styleRipple);

  document.querySelectorAll('button,.grade-card,.btn-ingresar,.asistencia-btn,.qr-box').forEach(el => {
    el.classList.add('ripple-host');
    el.addEventListener('click', function(e) {
      const r = this.getBoundingClientRect();
      const sz = Math.max(r.width, r.height);
      const dot = document.createElement('span');
      dot.className = 'ripple-dot';
      dot.style.cssText = `width:${sz}px;height:${sz}px;left:${e.clientX-r.left-sz/2}px;top:${e.clientY-r.top-sz/2}px`;
      this.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    });
  });

  /* ── 4. FADE-IN ON SCROLL ── */
  const fadeStyle = document.createElement('style');
  fadeStyle.textContent = `
    .fi{opacity:0;transform:translateY(26px);
      transition:opacity .55s ease,transform .55s ease}
    .fi.visible{opacity:1;transform:translateY(0)}
  `;
  document.head.appendChild(fadeStyle);

  const targets = document.querySelectorAll(
    '.grade-card,.footer-section,.qr,.right,.left,.login-container,.form-box,table,section'
  );
  targets.forEach((el, i) => {
    el.classList.add('fi');
    el.style.transitionDelay = (i % 6) * 0.07 + 's';
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  targets.forEach(el => io.observe(el));

  /* ── 5. TOAST NOTIFICATION ── */
  window.showToast = function(msg, type = 'success') {
    const prev = document.querySelector('.ap-toast');
    if (prev) prev.remove();
    const t = document.createElement('div');
    const bg = type === 'error'
      ? 'linear-gradient(135deg,#c0392b,#e74c3c)'
      : 'linear-gradient(135deg,#0a3d62,#117ecb)';
    t.className = 'ap-toast';
    t.innerHTML = `<span>${msg}</span>`;
    t.style.cssText = `
      position:fixed;bottom:32px;left:50%;
      transform:translateX(-50%) translateY(80px);
      background:${bg};color:#fff;
      padding:14px 30px;border-radius:40px;
      font-family:'Poppins',sans-serif;font-size:14px;font-weight:600;
      box-shadow:0 6px 24px rgba(17,126,203,.45);
      z-index:99999;transition:transform .38s cubic-bezier(.34,1.56,.64,1),opacity .38s;
      opacity:0;white-space:nowrap;
    `;
    document.body.appendChild(t);
    requestAnimationFrame(() => {
      t.style.transform = 'translateX(-50%) translateY(0)';
      t.style.opacity = '1';
    });
    setTimeout(() => {
      t.style.transform = 'translateX(-50%) translateY(80px)';
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 400);
    }, 3200);
  };

  /* ── 6. FORM SUBMIT TOAST ── */
  document.querySelectorAll('form').forEach(form => {
    if (form.id === 'loginForm') return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('¡Enviado correctamente! ✓');
    });
  });

  /* ── 7. GRADE CARDS — tooltip "Ver detalles" ── */
  document.querySelectorAll('.grade-card').forEach(card => {
    card.setAttribute('title', 'Ver lista de asistencia');
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-6px) scale(1.07)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });

  /* ── 8. TABLA ASISTENCIA — contador en tiempo real ── */
  const updateCounter = () => {
    const btns = document.querySelectorAll('.asistencia-btn');
    if (!btns.length) return;
    let presentes = 0, ausentes = 0;
    btns.forEach(b => b.classList.contains('presente') ? presentes++ : ausentes++);
    let counter = document.getElementById('ap-counter');
    if (!counter) {
      counter = document.createElement('div');
      counter.id = 'ap-counter';
      counter.style.cssText = `
        display:flex;gap:16px;margin-bottom:14px;font-family:'Poppins',sans-serif;
      `;
      const table = document.getElementById('tablaAsistencia');
      if (table) table.parentNode.insertBefore(counter, table);
    }
    counter.innerHTML = `
      <span style="background:linear-gradient(135deg,#1e8c3f,#28a745);color:#fff;
        padding:7px 18px;border-radius:20px;font-weight:700;font-size:13px;
        box-shadow:0 3px 10px rgba(40,167,69,.3)">
        ✓ Presentes: ${presentes}
      </span>
      <span style="background:linear-gradient(135deg,#b02030,#dc3545);color:#fff;
        padding:7px 18px;border-radius:20px;font-weight:700;font-size:13px;
        box-shadow:0 3px 10px rgba(220,53,69,.3)">
        ✗ Ausentes: ${ausentes}
      </span>
    `;
  };
  updateCounter();
  document.querySelectorAll('.asistencia-btn').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(updateCounter, 50));
  });

  /* ── 9. NAV SCROLL SHRINK ── */
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.style.boxShadow = '0 4px 24px rgba(17,126,203,.4)';
      nav.style.padding = '0';
    } else {
      nav.style.boxShadow = '';
      nav.style.padding = '';
    }
  }, { passive: true });

});
