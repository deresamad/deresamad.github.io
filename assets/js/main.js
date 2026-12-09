// Main navigation functionality
document.addEventListener('DOMContentLoaded', function () {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle (if you add one later)
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function () {
            const nav = document.querySelector('nav ul');
            nav.classList.toggle('active');
        });
    }

    // Add active class to current navigation item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav ul li a').forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Animate project cards with stagger
                if (entry.target.id === 'projects') {
                    const cards = entry.target.querySelectorAll('.project-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
                // Animate skill columns
                if (entry.target.id === 'skills') {
                    const columns = entry.target.querySelectorAll('.skill-column');
                    columns.forEach((column, index) => {
                        setTimeout(() => {
                            column.style.opacity = '1';
                            column.style.transform = 'translateY(0)';
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // Animate project cards on load
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Animate skill columns on load
    const skillColumns = document.querySelectorAll('.skill-column');
    skillColumns.forEach(column => {
        column.style.opacity = '0';
        column.style.transform = 'translateY(20px)';
        column.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Project page specific functionality
    if (window.location.pathname.includes('projects/')) {
        // Add any project-specific JavaScript here
        console.log('Project page loaded');
    }
});

// Function to handle Power BI dashboard embedding
function embedPowerBIDashboard() {
    // This would be replaced with actual Power BI embedding code
    console.log('Power BI dashboard embedded');
}

// Initialize any additional components
document.addEventListener('DOMContentLoaded', embedPowerBIDashboard);

// Add parallax effect to header
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
        header.style.opacity = 1 - (scrolled / 500);
    }
});

// Scroll progress bar and active nav link while scrolling
(function () {
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.appendChild(bar);
    const links = document.querySelectorAll('nav ul li a');
    function update() {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
        let current = '';
        document.querySelectorAll('section[id]').forEach(sec => {
            if (sec.getBoundingClientRect().top < window.innerHeight * 0.4) current = sec.id;
        });
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
})();


// Motion layer: hero particles, card tilt, cursor glow, reveal on scroll
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // Hero particle network
    const cv = document.getElementById('hero-particles');
    if (cv) {
        const ctx = cv.getContext('2d');
        let w, h, pts = [];
        function size() {
            w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
            const n = Math.min(60, Math.floor(w / 24));
            pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
        }
        function tick() {
            ctx.clearRect(0, 0, w, h);
            pts.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; });
            for (let i = 0; i < pts.length; i++) {
                ctx.fillStyle = 'rgba(103,232,249,.7)';
                ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 2, 0, 6.283); ctx.fill();
                for (let k = i + 1; k < pts.length; k++) {
                    const d = Math.hypot(pts[i].x - pts[k].x, pts[i].y - pts[k].y);
                    if (d < 130) { ctx.strokeStyle = 'rgba(103,232,249,' + (0.25 * (1 - d / 130)) + ')'; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[k].x, pts[k].y); ctx.stroke(); }
                }
            }
            requestAnimationFrame(tick);
        }
        size(); tick(); window.addEventListener('resize', size);
    }

    // Project card tilt and spotlight
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', (x * 100) + '%');
            card.style.setProperty('--my', (y * 100) + '%');
            card.style.transform = 'perspective(900px) rotateX(' + ((.5 - y) * 5) + 'deg) rotateY(' + ((x - .5) * 6) + 'deg) translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    // Cursor glow
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    document.body.appendChild(glow);
    window.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; document.body.classList.add('cursor-on'); }, { passive: true });

    // Reveal on scroll for skill columns and form
    const targets = document.querySelectorAll('.skills-banner, .contact-form, .about-text');
    targets.forEach(t => t.classList.add('reveal'));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15 });
    targets.forEach(t => io.observe(t));
})();


// Ball cursor with easing trail, plus scroll parallax on orbs
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches) return;
    const dot = document.createElement('div'); dot.id = 'cur-dot';
    const ring = document.createElement('div'); ring.id = 'cur-ring';
    document.body.append(ring, dot);
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; document.body.classList.add('cur-on'); dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; }, { passive: true });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => { document.body.classList.toggle('cur-hover', !!e.target.closest('a,button,.project-card,.badge,.skill-item')); });
})();
