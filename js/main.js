document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SMOOTH SCROLLING & ACTIVE MENU ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = 'home';
        const headerOffset = 150;
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerOffset;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
            current = sections[sections.length - 1].getAttribute('id');
        }
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // --- 2. COPY CA ---
    const copyCaBtn = document.getElementById('copyCaBtn');
    const toast = document.getElementById('toast');
    const contractAddress = "COMING SOON ON PUMP.FUN";

    if (copyCaBtn) {
        copyCaBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(contractAddress);
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 3000);
            } catch (err) {
                console.error('Failed to copy', err);
            }
        });
    }

    // --- 3. SCROLL REVEAL для Roadmap ---
    const phaseCards = document.querySelectorAll('.phase-reveal');
    if (phaseCards.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        phaseCards.forEach(card => revealObserver.observe(card));
    }

});
