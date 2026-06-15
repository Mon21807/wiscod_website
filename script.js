document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });

    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close menu on link click
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Counter Animation for Stats
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.innerText = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = target;
            }
        };
        updateCounter();
    };

    // Intersection Observer for counters
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));

    // Active nav on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Hero Slider Functionality
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 5000;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });
    
    function resetInterval() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
        slideInterval = setInterval(nextSlide, intervalTime);
    }
    
    slideInterval = setInterval(nextSlide, intervalTime);
    
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            if (slideInterval) {
                clearInterval(slideInterval);
            }
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    }

    console.log('WISCOD Website Loaded!');
});

    // ========== RECENT ACTIVITIES - IMAGE GALLERY LIGHTBOX ==========
    
    // Create lightbox modal
    function createLightbox() {
        if (document.querySelector('.activity-lightbox')) return;
        
        const lightbox = document.createElement('div');
        lightbox.className = 'activity-lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <button class="lightbox-close"><i class="fas fa-times"></i></button>
                <button class="lightbox-prev"><i class="fas fa-chevron-left"></i></button>
                <img src="" alt="Full view" class="lightbox-img">
                <button class="lightbox-next"><i class="fas fa-chevron-right"></i></button>
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lightbox);
    }
    
    // Initialize gallery
    function initActivityGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        let currentImages = [];
        let currentIndex = 0;
        
        function getAllImages() {
            const images = [];
            document.querySelectorAll('.gallery-item img').forEach((img, idx) => {
                images.push({
                    src: img.src,
                    caption: img.alt || 'WISCOD Activity',
                    parent: img.closest('.gallery-item')
                });
            });
            return images;
        }
        
        function openLightbox(images, index) {
            createLightbox();
            currentImages = images;
            currentIndex = index;
            
            const lightbox = document.querySelector('.activity-lightbox');
            const lightboxImg = lightbox.querySelector('.lightbox-img');
            const lightboxCaption = lightbox.querySelector('.lightbox-caption');
            
            lightboxImg.src = currentImages[currentIndex].src;
            lightboxCaption.textContent = currentImages[currentIndex].caption;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Close button
            lightbox.querySelector('.lightbox-close').onclick = () => {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            };
            
            // Previous button
            lightbox.querySelector('.lightbox-prev').onclick = () => {
                currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
                lightboxImg.src = currentImages[currentIndex].src;
                lightboxCaption.textContent = currentImages[currentIndex].caption;
            };
            
            // Next button
            lightbox.querySelector('.lightbox-next').onclick = () => {
                currentIndex = (currentIndex + 1) % currentImages.length;
                lightboxImg.src = currentImages[currentIndex].src;
                lightboxCaption.textContent = currentImages[currentIndex].caption;
            };
            
            // Close on overlay click
            lightbox.querySelector('.lightbox-overlay').onclick = () => {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            };
            
            // Keyboard navigation
            const keyHandler = (e) => {
                if (!lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', keyHandler);
                }
                if (e.key === 'ArrowLeft') {
                    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
                    lightboxImg.src = currentImages[currentIndex].src;
                    lightboxCaption.textContent = currentImages[currentIndex].caption;
                }
                if (e.key === 'ArrowRight') {
                    currentIndex = (currentIndex + 1) % currentImages.length;
                    lightboxImg.src = currentImages[currentIndex].src;
                    lightboxCaption.textContent = currentImages[currentIndex].caption;
                }
            };
            document.addEventListener('keydown', keyHandler);
        }
        
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                const allImages = getAllImages();
                openLightbox(allImages, index);
            });
        });
    }
    
    // Run when page loads
    setTimeout(initActivityGallery, 500);