
document.addEventListener('DOMContentLoaded', () => {

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // Copy CA
    const copyCaBtn = document.getElementById('copyCaBtn');
    const toast = document.getElementById('toast');
    const contractAddress = "COMING SOON ON PUMP.FUN"; 

    if (copyCaBtn) {
        copyCaBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(contractAddress);
                toast.style.transform = 'translateY(0)';
                toast.style.opacity = '1';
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
