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

    // Copy to Clipboard Functionality
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toastNotification');

    function showToast(message) {
        toast.querySelector('span').textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }

    copyBtns.forEach(btn => {
        btn.addEventListener('click', async function () {
            const textToCopy = this.getAttribute('data-copy');
            try {
                await navigator.clipboard.writeText(textToCopy);
                showToast('Copied to clipboard!');
                this.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            } catch (err) {
                showToast('Failed to copy');
            }
        });
    });

    // Scroll to Bank Details
    const scrollBtn = document.getElementById('scrollToBank');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const bankSection = document.querySelector('.bank-details');
            if (bankSection) {
                bankSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // Ripple effect on buttons
    const buttons = document.querySelectorAll('.copy-btn, .btn-primary, .btn-outline-white, .donate-btn');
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
        .copy-btn, .btn-primary, .btn-outline-white, .donate-btn { position:relative; overflow:hidden; }
    `;
    document.head.appendChild(style);

    console.log('Donate Page Loaded!');
});