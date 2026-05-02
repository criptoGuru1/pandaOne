document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SMOOTH SCROLLING И ПОДСВЕТКА МЕНЮ ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Плавный скролл при клике по меню
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; // Высота фиксированной шапки
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({ 
                    top: offsetPosition, 
                    behavior: 'smooth' 
                });
            }
        });
    });

    // Подсветка активного пункта меню при скролле
    window.addEventListener('scroll', () => {
        let current = 'home';
        const headerOffset = 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerOffset;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        // Фикс для последней секции
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
            current = sections[sections.length - 1].getAttribute('id'); 
        }

        // Теперь просто переключаем один класс 'active'
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });


    // --- 2. КОПИРОВАНИЕ АДРЕСА КОНТРАКТА ---
    const copyCaBtn = document.getElementById('copyCaBtn');
    const toast = document.getElementById('toast');
    const contractAddress = "COMING SOON ON PUMP.FUN"; 

    if (copyCaBtn) {
        copyCaBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(contractAddress);
                
                // Используем класс 'show' для управления анимацией уведомления
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
                
            } catch (err) {
                console.error('Failed to copy', err);
            }
        });
    }
});