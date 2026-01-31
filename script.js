document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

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

    const slides = document.querySelectorAll('.slide');
    const prevBtn = id('prevSlide');
    const nextBtn = id('nextSlide');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;
    let slideInterval;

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

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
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
        resetTimer();
    }

    function startTimer() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    startTimer();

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
