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

    // Contact Form Submission with PHP AJAX
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName')?.value || '';
            const lastName = document.getElementById('lastName')?.value || '';
            const contactEmail = document.getElementById('contactEmail').value;
            const subject = document.getElementById('subject').value;
            const contactMessage = document.getElementById('contactMessage').value;
            
            // Validation
            if (!firstName || !lastName || !contactEmail || !subject || !contactMessage) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(contactEmail)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Create FormData object
            const formData = new FormData();
            formData.append('firstName', firstName);
            formData.append('lastName', lastName);
            formData.append('contactEmail', contactEmail);
            formData.append('subject', subject);
            formData.append('contactMessage', contactMessage);
            
            try {
                // Send data to mail.php
                const response = await fetch('mail.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Show success message
                    contactForm.style.display = 'none';
                    formSuccess.classList.add('show');
                    
                    // Reset form after 5 seconds
                    setTimeout(() => {
                        contactForm.reset();
                        contactForm.style.display = 'flex';
                        formSuccess.classList.remove('show');
                    }, 5000);
                } else {
                    alert(result.message || 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Connection error. Please check your internet connection and try again.');
            } finally {
                // Remove loading state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }

    // Ripple effect on buttons
    const buttons = document.querySelectorAll('.submit-btn, .btn-primary, .btn-outline, .donate-btn');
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
        .submit-btn, .btn-primary, .btn-outline, .donate-btn { position:relative; overflow:hidden; }
    `;
    document.head.appendChild(style);

    console.log('Contact Page Loaded with PHP Mailer!');
});