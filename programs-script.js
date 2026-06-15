document.addEventListener('DOMContentLoaded', function () {

    // ── AOS (your original settings) ──────────────────────
    AOS.init({ duration: 800, once: true, offset: 100, easing: 'ease-in-out' });

    // ── Hamburger (original) ──────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }
    document.querySelectorAll('.nav-links a').forEach(item => {
        item.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navLinks?.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ── Header scroll effect (original) ──────────────────
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // ── Counter animation (original) ─────────────────────
    const counters = document.querySelectorAll('.stat-number');
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const update = () => {
            current += increment;
            if (current < target) { el.innerText = Math.floor(current); requestAnimationFrame(update); }
            else { el.innerText = target; }
        };
        update();
    };
    const cObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); cObserver.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => cObserver.observe(c));

    // ── Smooth scroll (original) ──────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const t = document.querySelector(this.getAttribute('href'));
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    });

    // ── Ripple effect (original) ──────────────────────────
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .donate-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            ripple.style.left = `${e.clientX - e.target.offsetLeft}px`;
            ripple.style.top  = `${e.clientY - e.target.offsetTop}px`;
            setTimeout(() => ripple.remove(), 600);
        });
    });
    const style = document.createElement('style');
    style.textContent = `
        .ripple { position:absolute; border-radius:50%; background:rgba(255,255,255,0.5); width:100px; height:100px; margin-top:-50px; margin-left:-50px; animation:ripple 0.6s linear; pointer-events:none; }
        @keyframes ripple { 0%{transform:scale(0);opacity:0.5} 100%{transform:scale(4);opacity:0} }
        .btn-primary,.btn-outline,.donate-btn{position:relative;overflow:hidden;}
    `;
    document.head.appendChild(style);

    // ── NEW: Lightbox for program images ─────────────────
    const overlay   = document.getElementById('lbOverlay');
    const lbImg     = document.getElementById('lbImg');
    const lbCaption = document.getElementById('lbCaption');
    const lbClose   = document.getElementById('lbClose');
    const lbPrev    = document.getElementById('lbPrev');
    const lbNext    = document.getElementById('lbNext');

    let galleryItems = [];
    let currentIdx   = 0;

    function showSlide(idx) {
        const photo = galleryItems[idx];
        const src   = photo.querySelector('img').src;
        const cap   = photo.getAttribute('data-caption') || '';
        // fade swap
        lbImg.style.opacity = '0';
        setTimeout(() => {
            lbImg.src         = src;
            lbCaption.textContent = cap;
            lbImg.style.opacity = '1';
            lbImg.style.transition = 'opacity 0.25s ease';
        }, 140);
        lbPrev.style.display = galleryItems.length > 1 ? 'flex' : 'none';
        lbNext.style.display = galleryItems.length > 1 ? 'flex' : 'none';
    }

    function openLb(photos, idx) {
        galleryItems = photos;
        currentIdx   = idx;
        showSlide(currentIdx);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLb() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Attach click to every .photo inside .prog-gallery
    document.querySelectorAll('.prog-gallery').forEach(grid => {
        const photos = Array.from(grid.querySelectorAll('.photo'));
        photos.forEach((photo, i) => {
            photo.addEventListener('click', () => openLb(photos, i));
        });
    });

    lbClose.addEventListener('click', closeLb);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeLb(); });
    lbPrev.addEventListener('click', e => { e.stopPropagation(); currentIdx = (currentIdx - 1 + galleryItems.length) % galleryItems.length; showSlide(currentIdx); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); currentIdx = (currentIdx + 1) % galleryItems.length; showSlide(currentIdx); });

    // Keyboard
    document.addEventListener('keydown', e => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape')     closeLb();
        if (e.key === 'ArrowLeft')  { currentIdx = (currentIdx - 1 + galleryItems.length) % galleryItems.length; showSlide(currentIdx); }
        if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % galleryItems.length; showSlide(currentIdx); }
    });

    // Touch swipe on lightbox
    let tx = 0;
    overlay.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
    overlay.addEventListener('touchend',   e => {
        const dx = e.changedTouches[0].screenX - tx;
        if (Math.abs(dx) < 40) return;
        currentIdx = dx < 0
            ? (currentIdx + 1) % galleryItems.length
            : (currentIdx - 1 + galleryItems.length) % galleryItems.length;
        showSlide(currentIdx);
    });
});