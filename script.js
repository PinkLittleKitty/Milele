document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('main-header');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (navToggle && navToggle.classList.contains('active')) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    const slides = document.querySelectorAll('.slide');
    const heroVideo = document.getElementById('hero-video');
    const prevBtn = id('prevSlide');
    const nextBtn = id('nextSlide');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;
    let slideInterval;
    const IMAGE_DURATION = 5000;

    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlides() {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        const activeSlide = slides[currentSlide];
        activeSlide.classList.add('active');
        dots[currentSlide].classList.add('active');

        if (activeSlide.classList.contains('video-slide')) {
            stopTimer();
            if (heroVideo) {
                heroVideo.currentTime = 0;
                heroVideo.play().catch(e => console.log("Autoplay blocked", e));
            }
        } else {
            if (heroVideo) heroVideo.pause();
            resetTimer();
        }
    }

    if (heroVideo) {
        heroVideo.addEventListener('ended', () => {
            if (slides[currentSlide].classList.contains('video-slide')) {
                nextSlide();
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlides();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlides();
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlides();
    }

    function startTimer() {
        stopTimer();
        slideInterval = setInterval(nextSlide, IMAGE_DURATION);
    }

    function stopTimer() {
        clearInterval(slideInterval);
    }

    function resetTimer() {
        startTimer();
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
    });

    updateSlides();

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            btn.disabled = true;
            btn.textContent = 'Enviando...';

            setTimeout(() => {
                formStatus.textContent = '¡Gracias! Su mensaje ha sido enviado correctamente.';
                formStatus.style.color = '#4ade80';
                contactForm.reset();
                btn.disabled = false;
                btn.textContent = 'Enviar Mensaje';

                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            }, 1500);
        });
    }

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    const serviceImages = document.querySelectorAll('.service-image img');
    serviceImages.forEach(img => {
        img.parentNode.addEventListener('mousemove', (e) => {
            const { offsetWidth: width, offsetHeight: height } = img.parentNode;
            const { offsetX: x, offsetY: y } = e;

            const moveX = (x / width - 0.5) * 20;
            const moveY = (y / height - 0.5) * 20;

            img.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        });

        img.parentNode.addEventListener('mouseleave', () => {
            img.style.transform = `scale(1.1) translate(0, 0)`;
        });
    });

    function id(str) {
        return document.getElementById(str);
    }
});
