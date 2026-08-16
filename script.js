// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('done');
        initAnimations();
    }, 2200);
});

// ============================================
// CUSTOM CURSOR
// ============================================
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
});

(function moveCursorFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(moveCursorFollower);
})();

// Hover states
document.querySelectorAll('a, button, .pill, .work-card, .contact-card, .metric-card, .skill-block, .achievement-item, .cert-pills span').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
        follower.classList.remove('on-card');
    });
});

// Extra-large cursor on work cards
document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('mouseenter', () => follower.classList.add('on-card'));
    card.addEventListener('mouseleave', () => follower.classList.remove('on-card'));
});

// ============================================
// LOCAL TIME
// ============================================
function updateTime() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('localTime').textContent = `LOCAL / ${h}:${m}:${s}`;
}
setInterval(updateTime, 1000);
updateTime();

// ============================================
// MENU OVERLAY (circle clip-path)
// ============================================
const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');

menuBtn.addEventListener('click', () => {
    const isOpen = menuOverlay.classList.toggle('open');
    menuBtn.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOverlay.classList.remove('open');
        menuBtn.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ============================================
// TOPBAR SCROLL EFFECT
// ============================================
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ============================================
// CYCLING HERO WORDS
// ============================================
const cycleWords = [
    'PRODUCTION CODE',
    'REAL SOLUTIONS',
    'SCALABLE SYSTEMS',
    'AI-POWERED APPS'
];
let wordIdx = 0;
const cycleEl = document.getElementById('cycleWord');

setInterval(() => {
    wordIdx = (wordIdx + 1) % cycleWords.length;
    cycleEl.style.opacity = '0';
    cycleEl.style.transform = 'translateY(-30px)';
    setTimeout(() => {
        cycleEl.textContent = cycleWords[wordIdx];
        cycleEl.style.opacity = '1';
        cycleEl.style.transform = 'translateY(0)';
    }, 300);
}, 2500);

// Inline transition for cycle word
cycleEl.style.transition = 'opacity 0.3s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

// ============================================
// EXPERIENCE ACCORDION
// ============================================
document.querySelectorAll('.exp-item-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const wasOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.exp-item').forEach(i => i.classList.remove('open'));

        // Open clicked if it wasn't open
        if (!wasOpen) item.classList.add('open');
    });
});

// Open first by default
const firstExp = document.querySelector('.exp-item');
if (firstExp) firstExp.classList.add('open');

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.dataset.count);
                const duration = 1500;
                const start = performance.now();

                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    entry.target.textContent = Math.floor(eased * target);
                    if (progress < 1) requestAnimationFrame(update);
                    else entry.target.textContent = target;
                }
                requestAnimationFrame(update);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

// ============================================
// SCROLL REVEAL
// ============================================
function initAnimations() {
    // Add reveal class
    const revealSelectors = [
        '.about-hello', '.about-intro', '.view-btn',
        '.metric-card', '.section-tag', '.work-title', '.exp-title',
        '.cool-title', '.work-card', '.skill-block',
        '.achievement-item', '.certs-wrap', '.contact-heading',
        '.contact-card', '.exp-item',
    ];

    revealSelectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => el.classList.add('reveal-up'));
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger delay
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 60);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

    animateCounters();
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// MAGNETIC EFFECT ON BUTTONS
// ============================================
if (window.innerWidth > 768) {
    document.querySelectorAll('.menu-btn, .view-btn, .contact-card').forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

// ============================================
// WORK CARD PARALLAX TILT
// ============================================
if (window.innerWidth > 768) {
    document.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `
                perspective(800px)
                rotateY(${x * 6}deg)
                rotateX(${-y * 6}deg)
                translateY(-8px)
            `;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

console.log('%c✌️ Built by Aditya Raj', 'color: #a78bfa; font-size: 14px; font-weight: bold;');
