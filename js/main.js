document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SMOOTH SCROLLING И ПОДСВЕТКА МЕНЮ ---

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Классы Tailwind для активной (выбранной) ссылки
    const activeClasses = ['text-brand-red', 'underline', 'decoration-2', 'underline-offset-4'];
    // Классы Tailwind для неактивной ссылки
    const inactiveClasses = ['hover:text-brand-red'];

    // Плавный скролл при клике по меню
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Защита от пустых ссылок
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

    // Подсветка активного пункта меню при скролле страницы
    window.addEventListener('scroll', () => {
        let current = 'home'; // По умолчанию активна первая секция
        const headerOffset = 150; // Погрешность скролла (чтобы секция переключалась чуть заранее)

        // Проверяем каждую секцию: доскроллили ли мы до нее?
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerOffset;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        // ФИКС ДЛЯ ПОСЛЕДНЕЙ СЕКЦИИ: 
        // Проверяем, достигли ли мы самого низа страницы (с погрешностью 10px)
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
            // Если да, принудительно делаем активным ID самой последней секции
            current = sections[sections.length - 1].getAttribute('id'); 
        }

        // Перекидываем классы меню в зависимости от текущей секции
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${current}`) {
                // Если это текущая секция - добавляем активные классы и убираем неактивные
                link.classList.add(...activeClasses);
                link.classList.remove(...inactiveClasses);
            } else {
                // Если не текущая - наоборот
                link.classList.remove(...activeClasses);
                link.classList.add(...inactiveClasses);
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
                // Копируем текст в буфер обмена
                await navigator.clipboard.writeText(contractAddress);
                
                // Показываем всплывающее уведомление (Toast)
                toast.style.transform = 'translateY(0)';
                toast.style.opacity = '1';
                
                // Прячем уведомление через 3 секунды
                setTimeout(() => {
                    toast.style.transform = 'translateY(20px)';
                    toast.style.opacity = '0';
                }, 3000);
                
            } catch (err) {
                console.error('Failed to copy', err);
            }
        });
    }
});