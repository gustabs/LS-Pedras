document.addEventListener('DOMContentLoaded', () => {

    window.updateFlashlight = function (e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    };

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                if (entry.target.classList.contains('text-clip-anim')) {
                    const spans = entry.target.querySelectorAll(':scope > span');
                    spans.forEach((span, i) => {
                        span.style.transitionDelay = `${i * 0.25}s`;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .text-clip-anim').forEach((el) => {
        observer.observe(el);
    });

    const footerBtn = document.querySelector('footer button');
    if(footerBtn) {
        footerBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

