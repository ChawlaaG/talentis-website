document.addEventListener('DOMContentLoaded', function() {

    // ── PARTICLES (desktop only) ──────────────────────────
    if (window.innerWidth > 768) initParticles();

    // Show How We Work section by default (candidate mode is default)
    var hwwDefault = document.getElementById('hwwSection');
    if (hwwDefault) hwwDefault.style.display = 'block';

    // ── STICKY NAVBAR ────────────────────────────────────
    var navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (navbar) navbar.classList.toggle('sticky', window.scrollY > 50);
    });

    // ── HAMBURGER MENU ───────────────────────────────────
    var hamburger = document.getElementById('hamburger');
    var navLinks  = document.getElementById('navLinks');
    var backdrop  = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.id = 'navBackdropDyn';
    document.body.appendChild(backdrop);

    function openMenu() {
        if (!navLinks || !hamburger) return;
        navLinks.classList.add('mobile-open');
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        backdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
        if (!navLinks || !hamburger) return;
        navLinks.classList.remove('mobile-open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.contains('mobile-open') ? closeMenu() : openMenu();
        });
        navLinks.querySelectorAll('a').forEach(function(a) {
            a.addEventListener('click', closeMenu);
        });
        backdrop.addEventListener('click', closeMenu);
    }

    // ── STATS COUNTER ────────────────────────────────────
    runStatsWhenVisible();

    // ── CONTACT FORM ─────────────────────────────────────
    var form    = document.getElementById('contactForm');
    var success = document.getElementById('cfSuccess');
    if (form) {
        // File upload text change
        var resumeInput = document.getElementById('resumeFile');
        var resumeText = document.getElementById('resumeFileText');
        if (resumeInput && resumeText) {
            resumeInput.addEventListener('change', function() {
                var fileName = this.files[0] ? this.files[0].name : 'Click to upload or drag & drop';
                resumeText.textContent = fileName;
                resumeText.style.color = this.files[0] ? 'var(--color-primary)' : 'var(--color-text)';
            });
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = document.getElementById('formSubmitBtn');
            var feedback = document.getElementById('formFeedback');
            var originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending...';
            btn.style.opacity = '0.7';
            btn.disabled = true;
            if(feedback) feedback.style.display = 'none';

            var formData = new FormData(form);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async function(response) {
                var json = await response.json();
                if (response.status == 200) {
                    form.style.display = 'none';
                    if (success) success.style.display = 'block';
                    form.reset();
                } else {
                    console.log(response);
                    if(feedback) {
                        feedback.textContent = "Error: " + json.message;
                        feedback.style.display = 'block';
                    }
                    btn.innerHTML = originalText;
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }
            })
            .catch(function(error) {
                console.log(error);
                if(feedback) {
                    feedback.textContent = "Network error. Please try again later.";
                    feedback.style.display = 'block';
                }
                btn.innerHTML = originalText;
                btn.style.opacity = '1';
                btn.disabled = false;
            });
        });
    }

    // ── SMOOTH SCROLL ────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
        a.addEventListener('click', function(e) {
            var target = document.querySelector(a.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // ── CONTACT POPUP ────────────────────────────────────
    var trigger   = document.getElementById('contactPopupTrigger');
    var box       = document.getElementById('contactPopupBox');
    var closeBtn  = document.getElementById('contactPopupClose');
    var popupWrap = document.getElementById('contactPopup');
    var popupOpen = false;

    function openContactPopup() {
        if (!box) return;
        box.style.display = 'block';
        requestAnimationFrame(function() {
            box.classList.add('open');
        });
        if (trigger) trigger.classList.add('popup-active');
        popupOpen = true;
    }

    function closeContactPopup() {
        if (!box) return;
        box.classList.remove('open');
        setTimeout(function() { box.style.display = 'none'; }, 300);
        if (trigger) trigger.classList.remove('popup-active');
        popupOpen = false;
    }

    if (trigger) {
        trigger.addEventListener('click', function(e) {
            e.stopPropagation();
            popupOpen ? closeContactPopup() : openContactPopup();
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            closeContactPopup();
        });
    }
    document.addEventListener('click', function(e) {
        if (popupOpen && popupWrap && !popupWrap.contains(e.target)) {
            closeContactPopup();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key !== 'Escape') return;
        if (navLinks && navLinks.classList.contains('mobile-open')) {
            closeMenu();
        }
        if (popupOpen) {
            closeContactPopup();
        }
    });

});

// ── DUAL HERO TOGGLE ──────────────────────────────────
function switchHero(mode) {
    var modeCandidate = document.getElementById('modeCandidate');
    var modeEmployer  = document.getElementById('modeEmployer');
    var btnCandidate  = document.getElementById('btnCandidate');
    var btnEmployer   = document.getElementById('btnEmployer');
    var hero          = document.getElementById('heroSection');
    var hww           = document.getElementById('hwwSection');
    var hwwE          = document.getElementById('hwwEmployerSection');
    var jobsSection   = document.getElementById('jobs');
    if (!modeCandidate || !modeEmployer) return;
    if (mode === 'candidate') {
        modeCandidate.style.display = 'block';
        modeEmployer.style.display  = 'none';
        btnCandidate.classList.add('active');
        btnEmployer.classList.remove('active');
        if (hero) hero.classList.remove('employer-mode');
        if (hww)  hww.style.display = 'block';
        if (hwwE) hwwE.style.display = 'none';
        if (jobsSection) jobsSection.style.display = 'block';
    } else {
        modeCandidate.style.display = 'none';
        modeEmployer.style.display  = 'block';
        btnCandidate.classList.remove('active');
        btnEmployer.classList.add('active');
        if (hero) hero.classList.add('employer-mode');
        if (hww)  hww.style.display = 'none';
        if (hwwE) hwwE.style.display = 'block';
        if (jobsSection) jobsSection.style.display = 'none';
    }
}

// ── STATS ─────────────────────────────────────────────
function runStatsWhenVisible() {
    var section = document.querySelector('.stats-strip');
    if (!section) return;
    var done = false;
    function tryRun() {
        if (done) return;
        var rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            done = true; countUp();
        }
    }
    tryRun();
    window.addEventListener('scroll', tryRun, { passive: true });
    setTimeout(tryRun, 500);
    setTimeout(tryRun, 1500);
}

function countUp() {
    document.querySelectorAll('.stat-number').forEach(function(el) {
        var target = parseInt(el.getAttribute('data-target') || '0', 10);
        var suffix = el.getAttribute('data-suffix') || '+';
        var steps  = 60;
        var current = 0;
        var step = Math.ceil(target / steps);
        var timer = setInterval(function() {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current + suffix;
        }, 30);
    });
}

// ── PARTICLES ─────────────────────────────────────────
function initParticles() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W, H, particles = [];
    function resize() {
        W = canvas.width  = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();
    for (var i = 0; i < 70; i++) {
        particles.push({ x: Math.random()*W, y: Math.random()*H,
            vx: (Math.random()-0.5)*0.6, vy: (Math.random()-0.5)*0.6, r: Math.random()*2.5+1 });
    }
    function draw() {
        ctx.clearRect(0,0,W,H);
        particles.forEach(function(p,i) {
            p.x+=p.vx; p.y+=p.vy;
            if(p.x<0||p.x>W) p.vx*=-1;
            if(p.y<0||p.y>H) p.vy*=-1;
            ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
            ctx.fillStyle='rgba(0,77,169,0.5)'; ctx.fill();
            for(var j=i+1;j<particles.length;j++){
                var q=particles[j], d=Math.hypot(p.x-q.x,p.y-q.y);
                if(d<160){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
                    ctx.strokeStyle='rgba(0,77,169,'+(0.2*(1-d/160))+')';
                    ctx.lineWidth=0.7; ctx.stroke(); }
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}

// ── INDUSTRY TABS — auto-rotating ────────────────────
(function() {
    var tabs    = document.querySelectorAll('.ind-tab');
    var panels  = document.querySelectorAll('.ind-panel');
    var dots    = document.querySelectorAll('.ind-dot');
    if (!tabs.length) return;

    var current  = 0;
    var total    = tabs.length;
    var timer    = null;
    var INTERVAL = 4000;

    function activate(idx) {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        panels.forEach(function(p) { p.classList.remove('active'); });
        dots.forEach(function(d) { d.classList.remove('active'); });
        tabs[idx].classList.add('active');
        panels[idx].classList.add('active');
        dots[idx].classList.add('active');
        current = idx;
    }

    function startAuto() {
        clearInterval(timer);
        timer = setInterval(function() {
            activate((current + 1) % total);
        }, INTERVAL);
    }

    // Tab clicks
    tabs.forEach(function(tab, i) {
        tab.addEventListener('click', function() {
            activate(i);
            startAuto(); // reset timer on manual click
        });
    });

    // Dot clicks
    dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
            activate(i);
            startAuto();
        });
    });

    startAuto();
})();

// ── WHY CHOOSE CAROUSEL ──────────────────────────────
(function() {
    var track   = document.getElementById('wcTrack');
    var labelEl = document.getElementById('wcLabel');
    var descEl  = document.getElementById('wcDesc');
    var prevBtn = document.getElementById('wcPrev');
    var nextBtn = document.getElementById('wcNext');
    if (!track) return;

    var DATA = [
        {
            label: 'Industry Specialized',
            desc:  'Pharma & Chemical focus means deeper expertise and better matches for every role.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>'
        },
        {
            label: 'Fast Placement',
            desc:  'Most positions filled within 10 working days. Quick turnaround on every open role.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>'
        },
        {
            label: 'Verified Companies',
            desc:  'Only trusted and verified industry leaders in our network. Every company is screened.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
            label: 'End-to-End Support',
            desc:  'From initial screening right through to joining day and beyond. We stay with you.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
            label: 'Fresher Friendly',
            desc:  'Dedicated entry-level roles across pharma & chemical companies for fresh graduates.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>'
        },
        {
            label: 'Weekly Updates',
            desc:  'New jobs and walk-in drives added every week. Stay informed via WhatsApp channel.',
            svg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
        }
    ];

    var TOTAL    = DATA.length;
    var current  = 0;
    var DURATION = 5000;
    var TICK     = 50;
    var elapsed  = 0;
    var timer    = null;
    var CIRC     = 440; // 2*PI*70

    // Build 5 visible slots: [-2,-1,0,1,2]
    function buildTrack() {
        track.innerHTML = '';
        var slots = [-2, -1, 0, 1, 2];
        slots.forEach(function(offset) {
            var idx = ((current + offset) % TOTAL + TOTAL) % TOTAL;
            var d   = DATA[idx];
            var el  = document.createElement('div');
            el.className = 'wc-item';
            if (offset === 0)             el.classList.add('pos-active');
            else if (Math.abs(offset)===1) el.classList.add('pos-adj1');
            else                           el.classList.add('pos-adj2');

            // Ring SVG only for active
            var ringHTML = offset === 0
                ? '<svg class="wc-ring-svg" viewBox="0 0 150 150"><circle class="wc-ring-track" cx="75" cy="75" r="70"/><circle class="wc-ring-prog" id="wcRingProg" cx="75" cy="75" r="70"/></svg>'
                : '';

            el.innerHTML =
                '<div class="wc-circ">' +
                    ringHTML +
                    '<div class="wc-icon-wrap">' + d.svg + '</div>' +
                '</div>';

            var o = offset;
            el.addEventListener('click', function() { goTo(((current + o) % TOTAL + TOTAL) % TOTAL); });
            track.appendChild(el);
        });

        // Update label + desc
        labelEl.textContent = DATA[current].label;
        descEl.textContent  = DATA[current].desc;
        // Force re-animation
        labelEl.style.animation = 'none';
        descEl.style.animation  = 'none';
        requestAnimationFrame(function() {
            labelEl.style.animation = '';
            descEl.style.animation  = '';
        });
    }

    function setRingProgress(pct) {
        var ring = document.getElementById('wcRingProg');
        if (ring) ring.style.strokeDashoffset = CIRC - (pct * CIRC);
    }

    function goTo(idx) {
        current = idx;
        elapsed = 0;
        setRingProgress(0);
        buildTrack();
        resetTimer();
    }

    function resetTimer() {
        clearInterval(timer);
        elapsed = 0;
        timer = setInterval(function() {
            elapsed += TICK;
            var pct = Math.min(elapsed / DURATION, 1);
            setRingProgress(pct);
            if (elapsed >= DURATION) goTo((current + 1) % TOTAL);
        }, TICK);
    }

    if (prevBtn) prevBtn.addEventListener('click', function() { goTo((current - 1 + TOTAL) % TOTAL); });
    if (nextBtn) nextBtn.addEventListener('click', function() { goTo((current + 1) % TOTAL); });

    buildTrack();
    resetTimer();
})();
