// ===== Анимации при скролле (IntersectionObserver) =====
document.addEventListener('DOMContentLoaded', function() {

    // Настройка IntersectionObserver для анимаций
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Добавляем класс анимации
                entry.target.classList.add('aos-animate');

                // Обрабатываем задержку
                const delay = entry.target.dataset.aosDelay;
                if (delay) {
                    entry.target.style.transitionDelay = delay + 'ms';
                }

                // Отключаем наблюдение после анимации (одноразовая)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за всеми элементами с data-aos
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));

    // ===== Плавное появление гирлянды при загрузке =====
    const garlandLetters = document.querySelectorAll('.garland-letter');
    garlandLetters.forEach((letter, index) => {
        letter.style.opacity = '0';
        letter.style.transform = 'translateY(-20px) rotate(var(--rot, 0deg))';
        letter.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        setTimeout(() => {
            letter.style.opacity = '1';
            letter.style.transform = 'translateY(0) rotate(var(--rot, 0deg))';
        }, 200 + index * 100);
    });

    // ===== Плавное появление имён =====
    const names = document.querySelectorAll('.name');
    const ampersand = document.querySelector('.ampersand');

    if (ampersand) {
        ampersand.style.opacity = '0';
        ampersand.style.transform = 'scale(0.5)';
        ampersand.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        setTimeout(() => {
            ampersand.style.opacity = '1';
            ampersand.style.transform = 'scale(1)';
        }, 800);
    }

    names.forEach((name, index) => {
        name.style.opacity = '0';
        name.style.transform = 'translateY(20px)';
        name.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        setTimeout(() => {
            name.style.opacity = '1';
            name.style.transform = 'translateY(0)';
        }, 1000 + index * 200);
    });

    // ===== Параллакс эффект для сердечек =====
    const hearts = document.querySelectorAll('.heart');
    let ticking = false;

    function updateHearts() {
        const scrollY = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = scrollY / docHeight;

        hearts.forEach((heart, index) => {
            const speed = 0.3 + (index % 3) * 0.2;
            const offset = scrollY * speed * 0.1;
            const wobble = Math.sin(scrollY * 0.005 + index) * 5;

            heart.style.transform = `translateY(${offset}px) translateX(${wobble}px)`;
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHearts);
            ticking = true;
        }
    });

    // ===== Подсказка для пустых изображений =====
    const emptyPhotos = document.querySelectorAll('.polaroid-photo[src=""]');
    emptyPhotos.forEach(photo => {
        photo.style.background = 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)';
        photo.style.display = 'flex';
        photo.style.alignItems = 'center';
        photo.style.justifyContent = 'center';

        // Создаём placeholder с иконкой камеры
        const placeholder = document.createElement('div');
        placeholder.innerHTML = `
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="6" width="18" height="12" rx="2"/>
                <circle cx="12" cy="12" r="3"/>
                <path d="M8 6l1.5-2h5L16 6"/>
            </svg>
        `;
        placeholder.style.opacity = '0.5';

        // Вставляем placeholder в родительский polaroid-frame
        const frame = photo.closest('.polaroid-frame');
        if (frame) {
            frame.style.position = 'relative';
            frame.appendChild(placeholder);
        }
    });

    // ===== Плавная прокрутка для якорных ссылок =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== Эффект конфетти при клике на дату =====
    const dateDay = document.querySelector('.date-day');
    if (dateDay) {
        dateDay.style.cursor = 'pointer';
        dateDay.addEventListener('click', function() {
            createConfetti(this);
        });
    }

    function createConfetti(element) {
        const colors = ['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6', '#e67e22'];
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = centerX + 'px';
            confetti.style.top = centerY + 'px';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            document.body.appendChild(confetti);

            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 50 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 50;

            let x = 0;
            let y = 0;
            let opacity = 1;

            const animate = () => {
                x += vx * 0.02;
                y += vy * 0.02 + 2;
                opacity -= 0.02;

                confetti.style.transform = `translate(${x}px, ${y}px)`;
                confetti.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    confetti.remove();
                }
            };

            requestAnimationFrame(animate);
        }
    }

    // ===== Подсветка текущего дня в календаре при наведении =====
    const calendarDays = document.querySelectorAll('.calendar-grid span:not(.empty):not(.highlighted)');
    calendarDays.forEach(day => {
        day.style.cursor = 'default';
        day.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(52, 152, 219, 0.1)';
        });
        day.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
        });
    });

    console.log('🎉 Свадебный сайт Лилии и Александра загружен!');
});