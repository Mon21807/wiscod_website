document.addEventListener('DOMContentLoaded', function () {

    // Initialize AOS
    AOS.init({ duration: 800, once: true, offset: 100, easing: 'ease-in-out' });

    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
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

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // Counter Animation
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

    // ========== CATEGORY FILTER ==========
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const noResults = document.getElementById('noResults');

    function filterGallery(category) {
        let visibleCount = 0;
        
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hide');
                visibleCount++;
            } else {
                item.classList.add('hide');
            }
        });

        // Show/hide no results message
        if (visibleCount === 0) {
            noResults.classList.add('show');
        } else {
            noResults.classList.remove('show');
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-filter');
            filterGallery(category);
        });
    });

    // ========== LIGHTBOX ==========
    const overlay = document.getElementById('lbOverlay');
    const lbImg = document.getElementById('lbImg');
    const lbCaption = document.getElementById('lbCaption');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');

    let currentImages = [];
    let currentIdx = 0;

    function showSlide(idx) {
        const img = currentImages[idx];
        const src = img.querySelector('img').src;
        const title = img.querySelector('.overlay-content h4')?.innerText || '';
        const desc = img.querySelector('.overlay-content p')?.innerText || '';
        
        lbImg.style.opacity = '0';
        setTimeout(() => {
            lbImg.src = src;
            lbCaption.textContent = `${title} - ${desc}`;
            lbImg.style.opacity = '1';
        }, 140);
        
        lbPrev.style.display = currentImages.length > 1 ? 'flex' : 'none';
        lbNext.style.display = currentImages.length > 1 ? 'flex' : 'none';
    }

    function openLightbox(images, index) {
        currentImages = images;
        currentIdx = index;
        showSlide(currentIdx);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Get all visible gallery items and attach click events
    function refreshGalleryClick() {
        const visibleItems = Array.from(document.querySelectorAll('.gallery-item:not(.hide)'));
        visibleItems.forEach((item, i) => {
            item.removeEventListener('click', item.clickHandler);
            item.clickHandler = () => openLightbox(visibleItems, i);
            item.addEventListener('click', item.clickHandler);
        });
    }

    // Watch for filter changes to refresh click events
    const observer = new MutationObserver(() => {
        refreshGalleryClick();
    });
    observer.observe(document.getElementById('galleryGrid'), { childList: true, subtree: true, attributes: true });

    // Initial click setup
    refreshGalleryClick();

    // Lightbox controls
    lbClose.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });
    lbPrev.addEventListener('click', e => { e.stopPropagation(); currentIdx = (currentIdx - 1 + currentImages.length) % currentImages.length; showSlide(currentIdx); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); currentIdx = (currentIdx + 1) % currentImages.length; showSlide(currentIdx); });

    // Keyboard navigation
    document.addEventListener('keydown', e => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') { currentIdx = (currentIdx - 1 + currentImages.length) % currentImages.length; showSlide(currentIdx); }
        if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % currentImages.length; showSlide(currentIdx); }
    });

    // Touch swipe
    let tx = 0;
    overlay.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
    overlay.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].screenX - tx;
        if (Math.abs(dx) < 40) return;
        currentIdx = dx < 0 ? (currentIdx + 1) % currentImages.length : (currentIdx - 1 + currentImages.length) % currentImages.length;
        showSlide(currentIdx);
    });

    // Ripple effect
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .donate-btn, .filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            ripple.style.left = `${e.clientX - e.target.offsetLeft}px`;
            ripple.style.top = `${e.clientY - e.target.offsetTop}px`;
            setTimeout(() => ripple.remove(), 600);
        });
    });
    const style = document.createElement('style');
    style.textContent = `
        .ripple { position:absolute; border-radius:50%; background:rgba(255,255,255,0.5); width:100px; height:100px; margin-top:-50px; margin-left:-50px; animation:ripple 0.6s linear; pointer-events:none; }
        @keyframes ripple { 0%{transform:scale(0);opacity:0.5} 100%{transform:scale(4);opacity:0} }
        .btn-primary, .btn-outline, .donate-btn, .filter-btn { position:relative; overflow:hidden; }
    `;
    document.head.appendChild(style);

    console.log('Gallery Page Loaded!');
});